# 菌山集选址资料室

访问地址为 https://xuanzhi.maoshanyiyuan.com 。登录后可以按目录浏览、新建和删除文件夹、切换网格/列表视图、查看图片缩略图与视频首帧预览、页内预览常见文件、拖拽或选择上传、下载和删除。所有人使用同一个 admin 账号，登录后拥有全部目录与文件的访问、上传和删除权限，同名上传或建目录会被拒绝。删除立即生效。

## 存储和认证

Cloudflare Worker 提供网页和认证，私有 R2 桶保存文件与账号记录。网站通过 Worker 的自定义域名提供服务。保持 R2 公共域名和 r2.dev 关闭。程序以带随机盐的 PBKDF2-SHA256 验证密码，签名会话使用 Secure、HttpOnly、SameSite cookie，有效期七天。改密会轮换该账号的会话密钥。共享密码由部署者在 Cloudflare 侧更新。

每个数据对象上限为 20,000,000 字节。浏览器对超限文件执行 gzip 无损压缩，仍超限时分片上传。分片全部到齐后才会出现在目录中。下载时浏览器自动还原原文件。此类文件不支持分段预览。普通文件支持 HTTP Range。每日清理超过两天的未完成上传。

## 部署

在 Cloudflare 创建或复用专用私有桶 xuanzhi-private。使用 Node.js 22 或更新版本运行 deploy.mjs。设置 CF_ACCOUNT_ID 和 CF_API_TOKEN，令牌需要目标账号的 Workers Scripts 写权限。脚本发布两个 ES 模块并设置清理计划。域名在 Worker 的 Domains & Routes 中绑定，现有部署已配置。

初始化或更换密码时，运行 node bootstrap.mjs，输入含英文和数字、最多 10 位的共享密码，再将新生成的 JSON 文件私下上传到专用桶的 accounts/admin。该文件含登录签名密钥，只能保存在私有位置。账号、资料文件和上传凭据均不应进入 Git。
