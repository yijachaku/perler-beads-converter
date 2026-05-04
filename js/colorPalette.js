/**
 * 拼豆颜色数据
 * 包含 Perler、Hama、Artkal 品牌的常用颜色
 */

const ColorPalette = {
    // Perler 品牌颜色
    perler: [
        { code: "P01", name: "白色", hex: "#FFFFFF" },
        { code: "P02", name: "奶油白", hex: "#FFF8E7" },
        { code: "P03", name: "浅黄", hex: "#FFF44F" },
        { code: "P04", name: "黄色", hex: "#FFD700" },
        { code: "P05", name: "橙色", hex: "#FFA500" },
        { code: "P06", name: "浅橙", hex: "#FFB347" },
        { code: "P07", name: "红色", hex: "#FF0000" },
        { code: "P08", name: "深红", hex: "#CC0000" },
        { code: "P09", name: "粉色", hex: "#FF69B4" },
        { code: "P10", name: "浅粉", hex: "#FFB6C1" },
        { code: "P11", name: "紫色", hex: "#800080" },
        { code: "P12", name: "浅紫", hex: "#9370DB" },
        { code: "P13", name: "深蓝", hex: "#00008B" },
        { code: "P14", name: "蓝色", hex: "#0000FF" },
        { code: "P15", name: "天蓝", hex: "#87CEEB" },
        { code: "P16", name: "浅蓝", hex: "#ADD8E6" },
        { code: "P17", name: "深绿", hex: "#006400" },
        { code: "P18", name: "绿色", hex: "#008000" },
        { code: "P19", name: "浅绿", hex: "#90EE90" },
        { code: "P20", name: "黄绿", hex: "#9ACD32" },
        { code: "P21", name: "棕色", hex: "#8B4513" },
        { code: "P22", name: "浅棕", hex: "#D2691E" },
        { code: "P23", name: "深灰", hex: "#404040" },
        { code: "P24", name: "灰色", hex: "#808080" },
        { code: "P25", name: "浅灰", hex: "#C0C0C0" },
        { code: "P26", name: "黑色", hex: "#000000" },
        { code: "P27", name: "米色", hex: "#F5DEB3" },
        { code: "P28", name: "桃色", hex: "#FFDAB9" },
        { code: "P29", name: "珊瑚色", hex: "#FF7F50" },
        { code: "P30", name: "靛蓝", hex: "#4B0082" }
    ],

    // Hama 品牌颜色
    hama: [
        { code: "H01", name: "白色", hex: "#FFFFFF" },
        { code: "H02", name: "奶油", hex: "#FFFDD0" },
        { code: "H03", name: "黄色", hex: "#FFD700" },
        { code: "H04", name: "橙色", hex: "#FF8C00" },
        { code: "H05", name: "红色", hex: "#FF0000" },
        { code: "H06", name: "粉红", hex: "#FF69B4" },
        { code: "H07", name: "淡粉", hex: "#FFB6C1" },
        { code: "H08", name: "紫色", hex: "#9400D3" },
        { code: "H09", name: "淡紫", hex: "#DDA0DD" },
        { code: "H10", name: "深蓝", hex: "#00008B" },
        { code: "H11", name: "蓝色", hex: "#4169E1" },
        { code: "H12", name: "天蓝", hex: "#87CEEB" },
        { code: "H13", name: "深绿", hex: "#006400" },
        { code: "H14", name: "绿色", hex: "#228B22" },
        { code: "H15", name: "浅绿", hex: "#90EE90" },
        { code: "H16", name: "棕色", hex: "#8B4513" },
        { code: "H17", name: "浅棕", hex: "#D2B48C" },
        { code: "H18", name: "深灰", hex: "#404040" },
        { code: "H19", name: "灰色", hex: "#808080" },
        { code: "H20", name: "浅灰", hex: "#D3D3D3" },
        { code: "H21", name: "黑色", hex: "#000000" },
        { code: "H22", name: "肤色", hex: "#FFDAB9" },
        { code: "H23", name: "芥末黄", hex: "#FFDB58" },
        { code: "H24", name: "青色", hex: "#00CED1" },
        { code: "H25", name: "橄榄绿", hex: "#556B2F" }
    ],

    // Artkal 品牌颜色（更丰富的色板）
    artkal: [
        { code: "A01", name: "纯白", hex: "#FFFFFF" },
        { code: "A02", name: "乳白", hex: "#FFF8F0" },
        { code: "A03", name: "柠檬黄", hex: "#FFF44F" },
        { code: "A04", name: "金黄", hex: "#FFD700" },
        { code: "A05", name: "橙黄", hex: "#FFA500" },
        { code: "A06", name: "橙色", hex: "#FF8C00" },
        { code: "A07", name: "朱红", hex: "#FF4500" },
        { code: "A08", name: "大红", hex: "#FF0000" },
        { code: "A09", name: "深红", hex: "#8B0000" },
        { code: "A10", name: "玫红", hex: "#FF007F" },
        { code: "A11", name: "粉色", hex: "#FF69B4" },
        { code: "A12", name: "浅粉", hex: "#FFB6C1" },
        { code: "A13", name: "紫红", hex: "#C71585" },
        { code: "A14", name: "紫色", hex: "#8B008B" },
        { code: "A15", name: "蓝紫", hex: "#8A2BE2" },
        { code: "A16", name: "淡紫", hex: "#DDA0DD" },
        { code: "A17", name: "深蓝", hex: "#00008B" },
        { code: "A18", name: "宝蓝", hex: "#4169E1" },
        { code: "A19", name: "天蓝", hex: "#87CEEB" },
        { code: "A20", name: "浅蓝", hex: "#ADD8E6" },
        { code: "A21", name: "青色", hex: "#008B8B" },
        { code: "A22", name: "深绿", hex: "#006400" },
        { code: "A23", name: "草绿", hex: "#228B22" },
        { code: "A24", name: "浅绿", hex: "#90EE90" },
        { code: "A25", name: "黄绿", hex: "#9ACD32" },
        { code: "A26", name: "橄榄", hex: "#556B2F" },
        { code: "A27", name: "深棕", hex: "#5C4033" },
        { code: "A28", name: "棕色", hex: "#8B4513" },
        { code: "A29", name: "浅棕", hex: "#D2B48C" },
        { code: "A30", name: "米色", hex: "#F5DEB3" },
        { code: "A31", name: "肤色", hex: "#FFDAB9" },
        { code: "A32", name: "黑色", hex: "#000000" },
        { code: "A33", name: "深灰", hex: "#404040" },
        { code: "A34", name: "灰色", hex: "#808080" },
        { code: "A35", name: "银灰", hex: "#C0C0C0" },
        { code: "A36", name: "珊瑚", hex: "#FF7F50" },
        { code: "A37", name: "靛蓝", hex: "#4B0082" },
        { code: "A38", name: "湖蓝", hex: "#00CED1" },
        { code: "A39", name: "桃红", hex: "#FF6B6B" },
        { code: "A40", name: "薄荷绿", hex: "#3EB489" }
    ],

    // 获取指定品牌的颜色列表
    getColors(brand) {
        return this[brand] || this.perler;
    },

    // 根据 hex 获取颜色信息
    getColorByHex(brand, hex) {
        const colors = this.getColors(brand);
        return colors.find(c => c.hex.toUpperCase() === hex.toUpperCase());
    },

    // 获取所有品牌
    getBrands() {
        return [
            { id: "perler", name: "Perler", count: this.perler.length },
            { id: "hama", name: "Hama", count: this.hama.length },
            { id: "artkal", name: "Artkal", count: this.artkal.length }
        ];
    }
};

// 导出（兼容模块和直接引用）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ColorPalette;
}
