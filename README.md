# 问卦 · 三炷香

[手机网页](https://uri2189.github.io/wengua/) · 传统文化体验与娱乐参考。延续原项目的本地存储 wen1 和三钱摇卦方式。新记录使用纳甲 2.0.1，保存毫秒时间、钱面和分析快照。按北京时间零时换日、交节换月，月令五行简化为辰戌丑未属土。不判暗动、伏神、出空或合化。多用神逐项列示。

## 运行

Node 22+，运行 node preview.cjs 后打开 http://127.0.0.1:8791/ 。运行 node test.mjs 测试算法。安装 Playwright 与 Edge 后在本地预览运行时执行 node check.cjs。测试使用临时浏览器和模拟接口。静态站点无需 Node。缓存更新后若显示旧首页，关闭旧标签再打开。

## 可选深度解卦

GitHub Pages 只提供前端。另部署整个仓库到支持 Node 22 的服务器，启动 node backend.mjs。用服务商的环境变量设置 DEEPSEEK_API_KEY，按需设置 DEEPSEEK_MODEL，默认 deepseek-flash。监听 HOST 默认 127.0.0.1，PORT 默认 8787。WEB_ORIGIN 默认 https://uri2189.github.io 。只反向代理 POST 和 OPTIONS /api/read 至 HTTPS 网关，勿暴露服务器目录。页面的“深度解卦服务设置”填写自己的完整 HTTPS 地址，含 /api/read。不要填密钥。

公开部署前在网关实施访问控制、限流及费用上限。Origin 检查及进程内每分钟十次的上限不能替代身份验证。后端不记录问题，也不转发历史记录。明确确认后提交本次问题、起卦时间、六次钱面及选择的用神，服务器按相同模块复算后调用 DeepSeek。模型只能返回六段文字，无法改写本地排盘。格式和术语过滤无法保证语义完全无误。成功自动保存至本机，导出文件为明文。

## 验收边界

Edge 390×844 触控模式，三次插入后实测燃烧 30016.5 ms。返回、跳过确认、静音开关、播放时钟、六摇、模拟失败与成功、离线回看通过。没有连接 iOS Safari、Android Chrome 或小程序，未核验真机听感和真实 DeepSeek 返回。
