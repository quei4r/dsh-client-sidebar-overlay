# dsh-client-sidebar-overlay

中文 | [English](README.en.md)

DSH 的侧栏补偿插件：**收起态不再占用布局宽度**，用一个鲸鱼按钮代替那条竖排图标栏；
窄视口下仍由 DSH 原生抽屉负责开合，本插件只做装饰与左右镜像。

## 行为

**宽视口（viewport ≥ 768）**

- 收起时：把 frame 的第一条网格轨道钉成 `0px !important`，隐藏 rail 列，并在会话头
  的 `更多操作` 与 `打开右侧边栏` 之间插入一个鲸鱼按钮；
- 点击：优先点击产品自己的 `button[data-sidebar-opener]`，没有则调用
  `ctx.layout.toggleSidebar()`；
- 展开时：**只移除我们的覆盖**（`removeProperty`），轨道交回产品自己的渲染值。

**窄视口（DSH 原生抽屉，`frame[data-sidebar-drawer]`）**

- 隐藏 `[data-shell-leading]` 并把 `--dsh-frame-leading-clearance` 归零，
  收起后抽屉不占任何宽度；
- 开合、动画、遮罩、inert 全部由 DSH 负责，插件不接管。

**左右镜像**

- 在官方 `sidebar.footer.action` 槽位放一个按钮，切换 frame 的
  `data-sflip-side="left|right"`；
- 右侧模式用结构选择器把抽屉列贴右、翻转边框、反向滑入；
- 选择写入 `localStorage['dsh.sflip.side']`，下次沿用。

**只读诊断**：`window.__sflip.dump()` 返回
`{ side, drawer, collapsed, pinned, frameCols, leading, col }`，纯内存读取，
不发请求、不写文件。

## 不做什么

- 不复刻抽屉：不改 `data-sidebar-collapsed`、不动遮罩与 inert；
- 不做旧版的浮层引擎：无绝对定位接管、无注入式 footer 行、无 popup 夹取、
  无 select 垫片、无 session-log 下载行（其选择器在 0.2.2 已不存在）；
- 不碰凭据、不发网络请求。

## 兼容性

- DSH ≥ 0.2.2（提供 `data-sidebar-drawer` / `data-sidebar-opener` 等标记）。
- 已在 0.2.2-rc.5 上验证：宽视口收起/展开、窄视口抽屉、左右镜像、刷新后侧别记忆。

## 安装

```sh
dsh plugin --profile web add github:quei4r/dsh-client-sidebar-overlay
```

安装后刷新页面一次（浏览器模块），无需重启宿主。

## 结构

```
client.js          浏览器半：frame 检测、钉轨、鲸鱼按钮、镜像 CSS、footer 按钮
index.js           宿主半：空实现（无路由）
cordis.patch.yml   bundle patch
```

## License

MIT
