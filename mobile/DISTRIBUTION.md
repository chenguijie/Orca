# Orca Pumpkii 手机端

## Android

[下载签名 APK](https://github.com/chenguijie/Orca/releases/download/pumpkii-android/Orca-Pumpkii.apk) · [版本与校验文件](https://github.com/chenguijie/Orca/releases) · [Pumpkii Mobile 工作流](https://github.com/chenguijie/Orca/actions/workflows/pumpkii-mobile.yml)

首次签名发布成功后，桌面下载按钮、下载二维码和上面的 APK 链接都指向同一份安装包。正式包沿用 `click.pumpkii.orca.mobile`。已安装公司版的手机可直接升级，签名不匹配时应先联系维护人员，避免卸载丢失配对信息。

在 GitHub Actions 里选择 **Pumpkii Mobile → Run workflow → main → android** 可手动构建。推送至 main 时，工作流只为手机端相关改动构建。共享文件还须被手机端实际引用，包含代码、图标等资源。纯桌面、说明文档、测试和 iOS 专属改动不触发 Android 打包。

- 未配置签名时，测试包仅保存在该次 Actions 的 `pumpkii-android` 构件中。包名后缀为 `.preview`，使用 Expo 测试签名，供开发验证。不要分发给团队或用于生产配对。
- 正式发布需要 GitHub Actions 环境 `pumpkii-android-signing` 中的 `ORCA_ANDROID_KEYSTORE_BASE64`、`ORCA_ANDROID_KEYSTORE_PASSWORD`、`ORCA_ANDROID_KEY_ALIAS` 和 `ORCA_ANDROID_KEY_PASSWORD`。分别填写原公司签名库的 Base64、库密码、签名别名和密钥密码。保持原密钥才能覆盖已安装版本。不要把密钥或密码提交到仓库。
- 只允许 main 分支访问签名环境。Gradle 构建结束后使用 Android SDK 的 apksigner 签名并校验证书。手动构建仅生成 Actions 构件，推送至 main 触发的签名构建会发布到**公开** GitHub Releases。请先保护 main 分支并审核工作流变更。预期证书 SHA-256 为 `e7a33074e652401a6b768e5d352e98e31a78e16dd31b7c8c0f4f8c436fa69937`。
- 工作流使用运行编号 N 生成版本 `0.1.N` 和 versionCode `10000 + N`。正式版标签为 `pumpkii-android-v0.1.N`。二维码使用固定的 `pumpkii-android` 入口，标记为预发布以便区分，APK 与版本标签下的文件相同。若重建工作流导致编号重置，需先调整版本策略。

## iOS

在同一工作流手动选择 `ios-simulator` 可获得适用于 Mac 上 iOS 模拟器的 `Orca-Simulator.zip`。真机版本需要使用团队的 Apple 开发者账号为 `click.pumpkii.orca.mobile` 配置签名和描述文件，再通过 Xcode 或团队 TestFlight 分发。当前没有公开的 iPhone 安装链接。

## Privacy

公司版使用局域网或团队自建中转进行配对。连接诊断可以复制到本机，分享前请检查其中的主机名和网络地址。Android 通过 GitHub 查询本仓库的已发布版本，桌面通过 GitHub 查询上游稳定版并比较本仓库的 main 分支。查询版本时不上传工作区内容。
