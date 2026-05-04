/**
 * 图像处理器
 * 负责将图片转换为拼豆图纸
 */

const ImageProcessor = {
    // 将图片绘制到 canvas 并获取像素数据
    getImageData(canvas, img) {
        const ctx = canvas.getContext('2d');
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        return ctx.getImageData(0, 0, canvas.width, canvas.height);
    },

    // 像素化处理
    pixelate(imageData, targetWidth, targetHeight) {
        const { width, height, data } = imageData;
        const result = [];
        const cellWidth = width / targetWidth;
        const cellHeight = height / targetHeight;

        for (let y = 0; y < targetHeight; y++) {
            const row = [];
            for (let x = 0; x < targetWidth; x++) {
                // 计算当前格子的平均颜色
                let r = 0, g = 0, b = 0, count = 0;

                const startX = Math.floor(x * cellWidth);
                const endX = Math.floor((x + 1) * cellWidth);
                const startY = Math.floor(y * cellHeight);
                const endY = Math.floor((y + 1) * cellHeight);

                for (let py = startY; py < endY && py < height; py++) {
                    for (let px = startX; px < endX && px < width; px++) {
                        const i = (py * width + px) * 4;
                        r += data[i];
                        g += data[i + 1];
                        b += data[i + 2];
                        count++;
                    }
                }

                if (count > 0) {
                    row.push({
                        r: Math.round(r / count),
                        g: Math.round(g / count),
                        b: Math.round(b / count)
                    });
                }
            }
            result.push(row);
        }

        return result;
    },

    // 颜色匹配模式
    adjustColor(r, g, b, mode) {
        switch (mode) {
            case 'vivid':
                // 增加饱和度
                const max = Math.max(r, g, b);
                const min = Math.min(r, g, b);
                if (max > 0) {
                    const factor = 1.3;
                    r = Math.min(255, Math.round(r + (r - 128) * (factor - 1)));
                    g = Math.min(255, Math.round(g + (g - 128) * (factor - 1)));
                    b = Math.min(255, Math.round(b + (b - 128) * (factor - 1)));
                }
                break;
            case 'soft':
                // 降低饱和度，趋向中性灰
                const gray = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
                const softFactor = 0.3;
                r = Math.round(r * (1 - softFactor) + gray * softFactor);
                g = Math.round(g * (1 - softFactor) + gray * softFactor);
                b = Math.round(b * (1 - softFactor) + gray * softFactor);
                break;
        }
        return { r, g, b };
    },

    // 计算两个颜色之间的距离（加权欧氏距离，考虑人眼感知）
    colorDistance(r1, g1, b1, r2, g2, b2) {
        // 使用人眼感知权重
        const rMean = (r1 + r2) / 2;
        const dR = r1 - r2;
        const dG = g1 - g2;
        const dB = b1 - b2;

        return Math.sqrt(
            (2 + rMean / 256) * dR * dR +
            4 * dG * dG +
            (2 + (255 - rMean) / 256) * dB * dB
        );
    },

    // 找到最匹配的拼豆颜色
    findBestMatch(r, g, b, palette) {
        let bestMatch = null;
        let bestDistance = Infinity;

        for (const color of palette) {
            const hex = color.hex;
            const pr = parseInt(hex.substr(1, 2), 16);
            const pg = parseInt(hex.substr(3, 2), 16);
            const pb = parseInt(hex.substr(5, 2), 16);

            const distance = this.colorDistance(r, g, b, pr, pg, pb);

            if (distance < bestDistance) {
                bestDistance = distance;
                bestMatch = color;
            }
        }

        return bestMatch;
    },

    // 限制颜色数量（使用 k-means 简化版）
    limitColors(pixelGrid, palette, maxColors) {
        // 统计所有使用的颜色
        const colorMap = new Map();
        const grid = [];

        for (const row of pixelGrid) {
            const gridRow = [];
            for (const pixel of row) {
                const match = this.findBestMatch(pixel.r, pixel.g, pixel.b, palette);
                const key = match.code;

                if (!colorMap.has(key)) {
                    colorMap.set(key, { ...match, count: 0 });
                }
                colorMap.get(key).count++;
                gridRow.push(match);
            }
            grid.push(gridRow);
        }

        // 如果颜色数量在限制内，直接返回
        if (colorMap.size <= maxColors) {
            return { grid, colorStats: Array.from(colorMap.values()) };
        }

        // 否则，保留使用最多的颜色，重新映射其他颜色
        const sortedColors = Array.from(colorMap.values())
            .sort((a, b) => b.count - a.count);

        const keptColors = sortedColors.slice(0, maxColors);
        const keptPalette = keptColors.map(c => c.hex);

        // 重新映射网格
        const newGrid = [];
        const newColorMap = new Map();

        for (const row of grid) {
            const newRow = [];
            for (const color of row) {
                if (keptColors.some(c => c.code === color.code)) {
                    newRow.push(color);
                    if (!newColorMap.has(color.code)) {
                        newColorMap.set(color.code, { ...color, count: 0 });
                    }
                    newColorMap.get(color.code).count++;
                } else {
                    // 找到最近的保留颜色
                    const hex = color.hex;
                    const r = parseInt(hex.substr(1, 2), 16);
                    const g = parseInt(hex.substr(3, 2), 16);
                    const b = parseInt(hex.substr(5, 2), 16);

                    let bestMatch = null;
                    let bestDist = Infinity;

                    for (const kept of keptColors) {
                        const kHex = kept.hex;
                        const kr = parseInt(kHex.substr(1, 2), 16);
                        const kg = parseInt(kHex.substr(3, 2), 16);
                        const kb = parseInt(kHex.substr(5, 2), 16);
                        const dist = this.colorDistance(r, g, b, kr, kg, kb);

                        if (dist < bestDist) {
                            bestDist = dist;
                            bestMatch = kept;
                        }
                    }

                    newRow.push(bestMatch);
                    if (!newColorMap.has(bestMatch.code)) {
                        newColorMap.set(bestMatch.code, { ...bestMatch, count: 0 });
                    }
                    newColorMap.get(bestMatch.code).count++;
                }
            }
            newGrid.push(newRow);
        }

        return { grid: newGrid, colorStats: Array.from(newColorMap.values()) };
    },

    // 主处理函数
    process(canvas, img, options) {
        const { width, height, brand, matchMode, maxColors } = options;
        const palette = ColorPalette.getColors(brand);

        // 获取图像数据
        const imageData = this.getImageData(canvas, img);

        // 像素化
        const pixelGrid = this.pixelate(imageData, width, height);

        // 应用颜色调整
        const adjustedGrid = pixelGrid.map(row =>
            row.map(pixel => this.adjustColor(pixel.r, pixel.g, pixel.b, matchMode))
        );

        // 颜色匹配并限制颜色数
        const result = this.limitColors(adjustedGrid, palette, maxColors);

        return result;
    }
};

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ImageProcessor;
}
