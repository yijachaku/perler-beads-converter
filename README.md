# 拼豆图纸生成器

免费在线将照片转换为拼豆图纸，支持 Perler、Hama、Artkal 等多品牌色板。

## 功能特性

- 📸 图片上传（支持拖拽）
- 🎨 支持 Perler、Hama、Artkal 三大品牌色板
- ⚙️ 自定义图纸尺寸
- 🎯 多种颜色匹配模式（精确/鲜艳/柔和）
- 📊 自动生成珠子数量统计
- 👁️ 多种视图模式（彩色/编号/混合）
- 📥 导出图片（含/不含统计）
- 🖨️ 打印功能
- 💬 微信反馈入口

## 快速使用

直接在浏览器中打开 `index.html` 即可使用，无需服务器。

## 部署到 GitHub Pages

1. 创建 GitHub 仓库
2. 上传所有文件
3. 进入仓库 Settings → Pages
4. 选择 `main` 分支，点击 Save
5. 等待几分钟即可访问

## 部署到 Vercel/Netlify

1. Fork 本仓库
2. 登录 [Vercel](https://vercel.com) 或 [Netlify](https://netlify.com)
3. 导入仓库
4. 自动部署完成

## 自定义二维码

将你的微信二维码图片保存为 `assets/qrcode.png`，替换占位文件即可。

## 文件结构

```
perler-beads-converter/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式
├── js/
│   ├── app.js          # 主应用逻辑
│   ├── imageProcessor.js  # 图像处理
│   └── colorPalette.js    # 颜色数据
├── assets/
│   └── qrcode.svg      # 微信二维码（需替换）
└── README.md
```

## 后续扩展计划

- [ ] 图纸分享功能
- [ ] 用户系统
- [ ] 社区讨论
- [ ] 更多拼豆品牌支持
- [ ] PDF 导出
- [ ] 图案模板库

## 技术栈

- 纯前端：HTML5 + CSS3 + JavaScript
- Canvas API 图像处理
- 本地存储保存设置

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License
