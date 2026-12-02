# 菌山集选址资料室

访问地址为 https://xuanzhi.maoshanyiyuan.com 。登录后可以按目录浏览、预览常见文件、下载、上传和删除。管理员可在页面底部的「账号设置」中创建合伙人账号，每个账号可以修改自己的密码。所有已授权成员共同维护整个资料室，同名上传会被拒绝。删除立即生效。

## 存储和认证

Cloudflare Worker 提供网页和认证，私有 R2 桶保存文件与账号记录。网站通过 Worker 的自定义域名提供服务。保持 R2 公共域名和 r2.dev 关闭。程序以带随机盐的 PBKDF2-SHA256 验证密码，签名会话使用 Secure、HttpOnly、SameSite cookie，有效期七天。改密会轮换该账号的会话密钥。管理员可通过 Cloudflare 控制台删除指定的 accounts/账号名 对象来撤销该账号的所有会话。

每个数据对象上限为 20,000,000 字节。浏览器对超限文件执行 gzip 无损压缩，仍超限时分片上传。分片全部到齐后才会出现在目录中。下载时浏览器自动还原原文件。此类文件不支持分段预览。普通文件支持 HTTP Range。每日清理超过两天的未完成上传。

## 部署

在 Cloudflare 创建或复用专用私有桶 xuanzhi-private。使用 Node.js 22 或更新版本运行 deploy.mjs。设置 CF_ACCOUNT_ID 和 CF_API_TOKEN，令牌需要目标账号的 Workers Scripts 写权限。脚本发布两个 ES 模块并设置清理计划。域名在 Worker 的 Domains & Routes 中绑定，现有部署已配置。

新环境可运行 node bootstrap.mjs，按提示输入初始管理员密码，将输出的 JSON 文件私下上传到专用桶的 accounts/admin。该文件含登录签名密钥，只能保存在私有位置。生产环境已有管理员时无需初始化。账号、资料文件和上传凭据均不应进入 Git。
