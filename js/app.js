/**
 * 主应用逻辑
 */

(function() {
    'use strict';

    // 状态
    const state = {
        image: null,
        grid: null,
        colorStats: null,
        options: {
            brand: 'perler',
            width: 48,
            height: 48,
            matchMode: 'accurate',
            maxColors: 30
        },
        zoom: 1,
        viewMode: 'color' // color, number, both
    };

    // DOM 元素
    const elements = {
        uploadSection: document.getElementById('uploadSection'),
        uploadArea: document.getElementById('uploadArea'),
        fileInput: document.getElementById('fileInput'),
        selectBtn: document.getElementById('selectBtn'),
        settingsSection: document.getElementById('settingsSection'),
        originalCanvas: document.getElementById('originalCanvas'),
        brandSelect: document.getElementById('brandSelect'),
        widthInput: document.getElementById('widthInput'),
        heightInput: document.getElementById('heightInput'),
        lockRatio: document.getElementById('lockRatio'),
        matchMode: document.getElementById('matchMode'),
        maxColors: document.getElementById('maxColors'),
        convertBtn: document.getElementById('convertBtn'),
        resultSection: document.getElementById('resultSection'),
        patternCanvas: document.getElementById('patternCanvas'),
        patternContainer: document.getElementById('patternContainer'),
        colorList: document.getElementById('colorList'),
        totalBeads: document.getElementById('totalBeads'),
        totalColors: document.getElementById('totalColors'),
        zoomLevel: document.getElementById('zoomLevel'),
        zoomIn: document.getElementById('zoomIn'),
        zoomOut: document.getElementById('zoomOut'),
        zoomFit: document.getElementById('zoomFit'),
        backBtn: document.getElementById('backBtn'),
        exportBtn: document.getElementById('exportBtn'),
        printBtn: document.getElementById('printBtn'),
        feedbackBtn: document.getElementById('feedbackBtn'),
        feedbackModal: document.getElementById('feedbackModal'),
        closeModal: document.getElementById('closeModal'),
        exportModal: document.getElementById('exportModal'),
        closeExportModal: document.getElementById('closeExportModal'),
        exportImage: document.getElementById('exportImage'),
        exportWithStats: document.getElementById('exportWithStats'),
        exportPDF: document.getElementById('exportPDF')
    };

    // 初始化
    function init() {
        bindEvents();
        loadSettings();
    }

    // 绑定事件
    function bindEvents() {
        // 上传相关
        elements.selectBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            elements.fileInput.click();
        });

        elements.uploadArea.addEventListener('click', () => {
            elements.fileInput.click();
        });

        elements.fileInput.addEventListener('change', handleFileSelect);

        // 拖拽上传
        elements.uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            elements.uploadArea.classList.add('drag-over');
        });

        elements.uploadArea.addEventListener('dragleave', () => {
            elements.uploadArea.classList.remove('drag-over');
        });

        elements.uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            elements.uploadArea.classList.remove('drag-over');
            if (e.dataTransfer.files.length > 0) {
                handleFile(e.dataTransfer.files[0]);
            }
        });

        // 尺寸锁定比例
        elements.widthInput.addEventListener('input', () => {
            if (elements.lockRatio.checked && state.image) {
                const ratio = state.image.height / state.image.width;
                elements.heightInput.value = Math.round(elements.widthInput.value * ratio);
            }
        });

        elements.heightInput.addEventListener('input', () => {
            if (elements.lockRatio.checked && state.image) {
                const ratio = state.image.width / state.image.height;
                elements.widthInput.value = Math.round(elements.heightInput.value * ratio);
            }
        });

        // 转换按钮
        elements.convertBtn.addEventListener('click', handleConvert);

        // 返回按钮
        elements.backBtn.addEventListener('click', () => {
            elements.resultSection.classList.add('hidden');
            elements.settingsSection.classList.remove('hidden');
        });

        // 缩放控制
        elements.zoomIn.addEventListener('click', () => {
            state.zoom = Math.min(3, state.zoom + 0.25);
            updateZoom();
        });

        elements.zoomOut.addEventListener('click', () => {
            state.zoom = Math.max(0.25, state.zoom - 0.25);
            updateZoom();
        });

        elements.zoomFit.addEventListener('click', fitPattern);

        // 视图模式切换
        document.querySelectorAll('[data-view]').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('[data-view]').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                state.viewMode = btn.dataset.view;
                if (state.grid) {
                    drawPattern();
                }
            });
        });

        // 导出按钮
        elements.exportBtn.addEventListener('click', () => {
            elements.exportModal.classList.remove('hidden');
        });

        elements.exportImage.addEventListener('click', () => exportAsImage(false));
        elements.exportWithStats.addEventListener('click', () => exportAsImage(true));
        elements.exportPDF.addEventListener('click', exportAsPDF);

        // 打印按钮
        elements.printBtn.addEventListener('click', handlePrint);

        // 反馈弹窗
        elements.feedbackBtn.addEventListener('click', () => {
            elements.feedbackModal.classList.remove('hidden');
        });

        elements.closeModal.addEventListener('click', () => {
            elements.feedbackModal.classList.add('hidden');
        });

        elements.closeExportModal.addEventListener('click', () => {
            elements.exportModal.classList.add('hidden');
        });

        // 点击遮罩关闭弹窗
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', () => {
                overlay.closest('.modal').classList.add('hidden');
            });
        });
    }

    // 处理文件选择
    function handleFileSelect(e) {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    }

    // 处理文件
    function handleFile(file) {
        if (!file.type.startsWith('image/')) {
            alert('请选择图片文件');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                state.image = img;

                // 显示原图预览
                const ctx = elements.originalCanvas.getContext('2d');
                const maxSize = 500;
                let w = img.width;
                let h = img.height;

                if (w > maxSize || h > maxSize) {
                    const ratio = Math.min(maxSize / w, maxSize / h);
                    w *= ratio;
                    h *= ratio;
                }

                elements.originalCanvas.width = w;
                elements.originalCanvas.height = h;
                ctx.drawImage(img, 0, 0, w, h);

                // 自动设置尺寸（保持比例）
                const defaultWidth = 48;
                const ratio = img.height / img.width;
                elements.widthInput.value = defaultWidth;
                elements.heightInput.value = Math.round(defaultWidth * ratio);

                // 显示设置面板
                elements.uploadSection.classList.add('hidden');
                elements.settingsSection.classList.remove('hidden');
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    // 处理转换
    function handleConvert() {
        if (!state.image) return;

        const options = {
            brand: elements.brandSelect.value,
            width: parseInt(elements.widthInput.value),
            height: parseInt(elements.heightInput.value),
            matchMode: elements.matchMode.value,
            maxColors: parseInt(elements.maxColors.value)
        };

        state.options = options;

        // 显示加载状态
        elements.convertBtn.disabled = true;
        elements.convertBtn.innerHTML = '<span class="loading"></span> 转换中...';

        // 使用 setTimeout 让 UI 有机会更新
        setTimeout(() => {
            try {
                const result = ImageProcessor.process(
                    elements.originalCanvas,
                    state.image,
                    options
                );

                state.grid = result.grid;
                state.colorStats = result.colorStats.sort((a, b) => b.count - a.count);

                // 显示结果
                elements.settingsSection.classList.add('hidden');
                elements.resultSection.classList.remove('hidden');

                // 绘制图纸
                drawPattern();

                // 更新统计
                updateStats();

                // 自动适应大小
                setTimeout(fitPattern, 100);

            } catch (error) {
                console.error('转换失败:', error);
                alert('转换失败，请重试');
            } finally {
                elements.convertBtn.disabled = false;
                elements.convertBtn.innerHTML = '✨ 开始转换';
            }
        }, 50);
    }

    // 绘制图纸
    function drawPattern() {
        const canvas = elements.patternCanvas;
        const ctx = canvas.getContext('2d');
        const grid = state.grid;

        if (!grid || grid.length === 0) return;

        const cellSize = 20;
        const width = grid[0].length;
        const height = grid.length;

        canvas.width = width * cellSize;
        canvas.height = height * cellSize;

        // 清空画布
        ctx.fillStyle = '#f1f5f9';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // 绘制网格和颜色
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const color = grid[y][x];
                const px = x * cellSize;
                const py = y * cellSize;

                // 绘制颜色块
                ctx.fillStyle = color.hex;
                ctx.fillRect(px + 1, py + 1, cellSize - 2, cellSize - 2);

                // 绘制边框
                ctx.strokeStyle = '#e2e8f0';
                ctx.lineWidth = 0.5;
                ctx.strokeRect(px, py, cellSize, cellSize);

                // 绘制编号（如果需要）
                if (state.viewMode === 'number' || state.viewMode === 'both') {
                    ctx.fillStyle = getContrastColor(color.hex);
                    ctx.font = `bold ${cellSize * 0.45}px Arial`;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';

                    const text = state.viewMode === 'both'
                        ? color.code.replace(/[A-Z]/g, '')
                        : color.code.replace(/[A-Z]/g, '');

                    ctx.fillText(text, px + cellSize / 2, py + cellSize / 2);
                }
            }
        }
    }

    // 获取对比色（确保文字可读）
    function getContrastColor(hex) {
        const r = parseInt(hex.substr(1, 2), 16);
        const g = parseInt(hex.substr(3, 2), 16);
        const b = parseInt(hex.substr(5, 2), 16);
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        return luminance > 0.5 ? '#000000' : '#FFFFFF';
    }

    // 更新统计信息
    function updateStats() {
        const stats = state.colorStats;

        // 清空列表
        elements.colorList.innerHTML = '';

        // 添加颜色项
        stats.forEach(color => {
            const item = document.createElement('div');
            item.className = 'color-item';
            item.innerHTML = `
                <div class="color-swatch" style="background-color: ${color.hex}"></div>
                <div class="color-info">
                    <div class="color-name">${color.name}</div>
                    <div class="color-code">${color.code}</div>
                </div>
                <div class="color-count">${color.count} 颗</div>
            `;
            elements.colorList.appendChild(item);
        });

        // 更新总数
        const total = stats.reduce((sum, c) => sum + c.count, 0);
        elements.totalBeads.textContent = total.toLocaleString();
        elements.totalColors.textContent = stats.length;
    }

    // 更新缩放
    function updateZoom() {
        elements.patternCanvas.style.transform = `scale(${state.zoom})`;
        elements.patternCanvas.style.transformOrigin = 'top left';
        elements.zoomLevel.textContent = Math.round(state.zoom * 100) + '%';
    }

    // 适应大小
    function fitPattern() {
        const container = elements.patternContainer;
        const canvas = elements.patternCanvas;

        if (!canvas.width || !canvas.height) return;

        const containerWidth = container.clientWidth - 20;
        const containerHeight = container.clientHeight - 20;

        const scaleX = containerWidth / canvas.width;
        const scaleY = containerHeight / canvas.height;

        state.zoom = Math.min(scaleX, scaleY, 1);
        updateZoom();
    }

    // 导出为图片
    function exportAsImage(includeStats) {
        const patternCanvas = elements.patternCanvas;

        if (!patternCanvas.width) return;

        let exportCanvas;

        if (includeStats) {
            // 创建包含统计信息的画布
            exportCanvas = document.createElement('canvas');
            const ctx = exportCanvas.getContext('2d');

            const statsWidth = 300;
            const totalWidth = patternCanvas.width + statsWidth;
            const totalHeight = Math.max(patternCanvas.height, 600);

            exportCanvas.width = totalWidth;
            exportCanvas.height = totalHeight;

            // 白色背景
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, totalWidth, totalHeight);

            // 绘制图纸
            ctx.drawImage(patternCanvas, 0, 0);

            // 绘制统计信息
            ctx.fillStyle = '#1e293b';
            ctx.font = 'bold 18px Arial';
            ctx.fillText('颜色统计', patternCanvas.width + 20, 30);

            ctx.font = '14px Arial';
            let y = 60;

            state.colorStats.forEach(color => {
                // 颜色方块
                ctx.fillStyle = color.hex;
                ctx.fillRect(patternCanvas.width + 20, y - 10, 20, 20);
                ctx.strokeStyle = '#e2e8f0';
                ctx.strokeRect(patternCanvas.width + 20, y - 10, 20, 20);

                // 颜色名称和数量
                ctx.fillStyle = '#334155';
                ctx.fillText(`${color.name} (${color.code}): ${color.count} 颗`, patternCanvas.width + 50, y + 4);

                y += 30;
            });

            // 总计
            y += 20;
            ctx.font = 'bold 16px Arial';
            ctx.fillStyle = '#6366f1';
            const total = state.colorStats.reduce((sum, c) => sum + c.count, 0);
            ctx.fillText(`总计: ${total} 颗`, patternCanvas.width + 20, y);
            ctx.fillText(`${state.colorStats.length} 种颜色`, patternCanvas.width + 20, y + 25);

        } else {
            exportCanvas = patternCanvas;
        }

        // 下载
        const link = document.createElement('a');
        link.download = `拼豆图纸_${state.options.width}x${state.options.height}.png`;
        link.href = exportCanvas.toDataURL('image/png');
        link.click();

        elements.exportModal.classList.add('hidden');
    }

    // 导出为 PDF（简单实现，实际可能需要引入 jsPDF 库）
    function exportAsPDF() {
        alert('PDF 导出功能开发中，建议先使用"导出图片"功能，然后使用图片查看器打印');
        elements.exportModal.classList.add('hidden');
    }

    // 打印
    function handlePrint() {
        const printWindow = window.open('', '_blank');
        const canvas = elements.patternCanvas;

        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>拼豆图纸</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        padding: 20px;
                        text-align: center;
                    }
                    h1 {
                        font-size: 24px;
                        margin-bottom: 10px;
                    }
                    .info {
                        color: #666;
                        margin-bottom: 20px;
                    }
                    img {
                        max-width: 100%;
                        height: auto;
                    }
                    .stats {
                        margin-top: 30px;
                        text-align: left;
                        display: inline-block;
                    }
                    .color-item {
                        display: flex;
                        align-items: center;
                        gap: 10px;
                        margin-bottom: 8px;
                    }
                    .color-swatch {
                        width: 20px;
                        height: 20px;
                        border: 1px solid #ccc;
                        display: inline-block;
                    }
                    @media print {
                        body { padding: 0; }
                    }
                </style>
            </head>
            <body>
                <h1>拼豆图纸</h1>
                <p class="info">尺寸: ${state.options.width} x ${state.options.height} | 品牌: ${state.options.brand}</p>
                <img src="${canvas.toDataURL('image/png')}">
                <div class="stats">
                    <h3>颜色统计</h3>
                    ${state.colorStats.map(c => `
                        <div class="color-item">
                            <span class="color-swatch" style="background: ${c.hex}"></span>
                            <span>${c.name} (${c.code}): ${c.count} 颗</span>
                        </div>
                    `).join('')}
                    <p style="margin-top: 15px; font-weight: bold;">
                        总计: ${state.colorStats.reduce((s, c) => s + c.count, 0)} 颗 |
                        ${state.colorStats.length} 种颜色
                    </p>
                </div>
            </body>
            </html>
        `);

        printWindow.document.close();
        setTimeout(() => printWindow.print(), 500);
    }

    // 保存设置到本地存储
    function saveSettings() {
        const settings = {
            brand: elements.brandSelect.value,
            matchMode: elements.matchMode.value,
            maxColors: elements.maxColors.value
        };
        localStorage.setItem('perlerSettings', JSON.stringify(settings));
    }

    // 加载设置
    function loadSettings() {
        try {
            const saved = localStorage.getItem('perlerSettings');
            if (saved) {
                const settings = JSON.parse(saved);
                if (settings.brand) elements.brandSelect.value = settings.brand;
                if (settings.matchMode) elements.matchMode.value = settings.matchMode;
                if (settings.maxColors) elements.maxColors.value = settings.maxColors;
            }
        } catch (e) {
            // 忽略错误
        }
    }

    // 监听设置变化并保存
    elements.brandSelect.addEventListener('change', saveSettings);
    elements.matchMode.addEventListener('change', saveSettings);
    elements.maxColors.addEventListener('change', saveSettings);

    // 初始化应用
    init();

})();
