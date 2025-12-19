# Next.js + Supabase 登录注册 Demo

这是一个基于 **Next.js 16** (最新版)、**Supabase** (后端云服务) 和 **Tailwind CSS v4** 的用户登录注册演示项目。

该项目实现了：
-   **主页 (`/home`)**：无需登录即可访问，展示登录状态。
-   **登录/注册 (`/login`)**：用户可以直接注册并自动登录，或使用已有账号登录。
-   **样式**：使用极其简约大气的现代化设计。

---

## 🚀 快速开始 (新手指南)

如果你拿到这个项目不知道怎么运行，请按以下步骤操作。

### 1. 准备环境

你需要安装 **Node.js** 才能运行此项目。

1.  访问 [Node.js 官网](https://nodejs.org/)。
2.  下载并安装 **LTS (长期支持版)**，建议版本 **v18.17.0** 或更高。
3.  安装在终端输入以下命令检查是否成功：
    ```bash
    node -v
    npm -v
    ```

### 2. 安装依赖

打开终端（Terminal 或 CMD），进入本项目文件夹，运行：

```bash
npm install
```

这会自动下载项目所需的所有代码库（这一步可能需要几分钟）。

### 3. 配置数据库 (Supabase)

本项目需要连接 Supabase 云数据库。你需要一个配置文件。

1.  在项目根目录下创建一个名为 `.env.local` 的文件。
2.  将以下内容复制进去（请使用你自己的 Supabase 项目密钥，或者询问项目提供者）：

```env
# 你的 Supabase 项目 URL
NEXT_PUBLIC_SUPABASE_URL=https://your-project-url.supabase.co

# 你的 Supabase 公开密钥 (Anon Key)
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

> **注意**：为了让注册功能免验证直接通过，你需要登录 Supabase 后台：
> 1. 进入 **Authentication** -> **Providers** -> **Email**。
> 2. **关闭 (Disable)** `Confirm email` 选项。
> 3. 点击保存。

### 4. 启动项目

在终端运行：

```bash
npm run dev
```

看到 `Ready in ...` 字样后，打开浏览器访问：

**http://localhost:3000**

---

## 🛠️ 常用命令

-   `npm run dev`: 启动开发服务器（平时用这个）。
-   `npm run build`: 打包项目（上线用）。
-   `npm run start`: 运行打包后的项目。

## 📂 项目结构说明

-   `app/home/page.tsx`: **主页**文件。
-   `app/login/page.tsx`: **登录页面**文件。
-   `app/login/actions.ts`: **登录逻辑**（后端代码）。
-   `utils/supabase/`: 连接数据库的工具文件。
-   `components/`: 存放页面组件（如按钮、输入框）。
