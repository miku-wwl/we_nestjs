# NestJS 指令创建项目

要使用 NestJS 指令创建项目，需按照以下步骤操作：

### 1. 安装 Nest CLI
首先需要全局安装 Nest 命令行工具（CLI），打开终端执行：
```bash
npm install -g @nestjs/cli
```

### 2. 创建新项目
使用 `nest new` 命令创建项目，语法为：
```bash
nest new 项目名称
```
例如创建名为 `my-nest-project` 的项目：
```bash
nest new my-nest-project
```

### 3. 选择包管理器
执行上述命令后，会提示选择包管理器（npm、yarn、pnpm），根据个人偏好选择即可（上下键切换，回车确认）。

### 4. 等待项目初始化
CLI 会自动创建项目目录结构、安装依赖，等待完成后进入项目目录：
```bash
cd my-nest-project
```

### 5. 启动开发服务器
运行以下命令启动开发模式（代码修改后自动重启）：
```bash
npm run start:dev
```

启动成功后，终端会显示服务运行在 `http://localhost:3000`，此时访问该地址会看到 NestJS 的默认欢迎页面。

### 项目结构说明（创建后自动生成）
```
my-nest-project/
├── src/
│   ├── app.controller.ts    # 根控制器
│   ├── app.module.ts        # 根模块
│   ├── app.service.ts       # 根服务
│   └── main.ts              # 入口文件（启动应用）
├── ...（配置文件和依赖）
```



### 使用 `nest new` 指令创建项目且不做任何修改时，`src/main.ts` 文件是 NestJS 应用的入口文件，负责引导和启动应用。默认内容如下：

```typescript
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}
bootstrap();
```

### 代码说明：
1. **导入依赖**：
   - `NestFactory`：Nest 的核心工厂类，用于创建应用实例
   - `AppModule`：项目的根模块（默认生成的 `app.module.ts`）

2. **bootstrap 函数**：
   - 异步函数，是应用的启动入口
   - `NestFactory.create(AppModule)`：创建 Nest 应用实例，参数为根模块
   - `app.listen(3000)`：让应用监听 3000 端口（默认端口）

这个默认文件非常简洁，仅包含启动应用的最基础逻辑。运行 `npm run start:dev` 后，应用会在 `http://localhost:3000` 启动，此时访问该地址会看到 NestJS 的默认欢迎页面。

如果需要自定义配置（如修改端口、启用 CORS 等），可以在 `create` 方法或 `listen` 之前添加相关配置，例如：

```typescript
// 示例：修改端口并启用CORS
async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  await app.listen(8080); // 改为8080端口
}
```



### 使用 `nest new` 创建项目后，默认生成的 `src/app.module.ts` 是应用的**根模块**（Root Module），NestJS 应用通过根模块组织整个应用的结构。默认内容如下：

```typescript
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
```

### 代码说明：
1. **导入依赖**：
   - `Module`：从 `@nestjs/common` 导入的装饰器，用于定义模块
   - `AppController`：默认生成的根控制器（`app.controller.ts`）
   - `AppService`：默认生成的根服务（`app.service.ts`）

2. **@Module 装饰器**：
   - 用于标记当前类为 NestJS 模块，并通过配置对象定义模块的属性：
     - `imports`：当前模块依赖的其他模块（默认为空，因为刚创建的项目没有其他模块）
     - `controllers`：当前模块包含的控制器（这里包含默认的 `AppController`）
     - `providers`：当前模块包含的服务（这里包含默认的 `AppService`，服务会被注入到控制器或其他服务中）

3. **AppModule 类**：
   - 根模块的类，整个应用从这个模块开始加载
   - 在 `main.ts` 中，`NestFactory.create(AppModule)` 正是通过这个根模块创建应用实例

根模块是 NestJS 应用的核心，所有其他模块（如后续创建的用户模块、订单模块等）最终都需要被导入到根模块或其依赖链中，才能被应用识别。


### 使用 Nest CLI 指令快速创建 `LoggerService` 并自动将其添加到模块的 `providers` 中，无需手动修改配置。

### 具体步骤：
在项目根目录的终端中执行以下指令：
```bash
nest generate service logger
# 或缩写形式
nest g s logger
```

### 指令说明：
- `nest g s` 是 `nest generate service` 的缩写，用于创建服务（Service）
- `logger` 是服务的名称，会生成对应的文件和目录


### 执行后会自动完成以下操作：
1. 在 `src` 目录下创建 `logger` 文件夹，包含两个文件：
   - `logger.service.ts`（服务实现）
   - `logger.service.spec.ts`（测试文件）

2. 自动将 `LoggerService` 注册到根模块 `app.module.ts` 的 `providers` 数组中，无需手动添加。


### 生成的 `logger.service.ts` 内容（默认）：
```typescript
import { Injectable } from '@nestjs/common';

@Injectable()
export class LoggerService {
  constructor() {}
}
```
- `@Injectable()` 装饰器标记该类为可注入的服务，使其能被 Nest 的依赖注入系统管理。


### 生成后 `app.module.ts` 的变化：
此时 `app.module.ts` 会自动导入并注册 `LoggerService`：
```typescript
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LoggerService } from './logger/logger.service'; // 自动导入

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, LoggerService], // 自动添加到providers
})
export class AppModule {}
```


### 使用方式：
之后可以在其他组件（如控制器、服务）中直接注入 `LoggerService` 使用，例如在 `AppController` 中：
```typescript
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { LoggerService } from './logger/logger.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly loggerService: LoggerService, // 注入LoggerService
  ) {}

  @Get()
  getHello(): string {
    // 可以调用loggerService的方法
    return this.appService.getHello();
  }
}
```

通过 Nest CLI 生成服务的好处是：自动处理模块注册、依赖导入，减少手动配置错误。



### 要在 `LoggerService` 中使用 `MessageFormatterService`，只需通过 **依赖注入（Dependency Injection）** 方式引入即可。由于两者都是通过 Nest CLI 生成的服务（均带有 `@Injectable()` 装饰器），Nest 的依赖注入系统会自动处理它们之间的依赖关系。

### 具体步骤：

#### 1. 先创建 `MessageFormatterService`
使用 Nest CLI 生成服务：
```bash
nest generate service message-formatter
# 或缩写
nest g s message-formatter
```

执行后会生成：
- `src/message-formatter/message-formatter.service.ts`
- 自动将 `MessageFormatterService` 注册到 `app.module.ts` 的 `providers` 中。


#### 2. 在 `LoggerService` 中注入 `MessageFormatterService`
修改 `src/logger/logger.service.ts`，在构造函数中声明对 `MessageFormatterService` 的依赖：

```typescript
import { Injectable } from '@nestjs/common';
import { MessageFormatterService } from '../message-formatter/message-formatter.service'; // 导入服务

@Injectable()
export class LoggerService {
  // 在构造函数中注入 MessageFormatterService
  constructor(
    private readonly messageFormatter: MessageFormatterService,
  ) {}

  // 示例：使用 MessageFormatterService 处理日志消息
  log(message: string) {
    // 调用 MessageFormatterService 的方法处理消息
    const formattedMessage = this.messageFormatter.format(message);
    console.log(`[Log] ${formattedMessage}`);
  }
}
```


#### 3. 完善 `MessageFormatterService` 的功能
在 `src/message-formatter/message-formatter.service.ts` 中添加具体的格式化逻辑：

```typescript
import { Injectable } from '@nestjs/common';

@Injectable()
export class MessageFormatterService {
  // 示例：格式化消息（添加时间戳）
  format(message: string): string {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] ${message}`;
  }
}
```


### 原理说明：
1. **依赖注入基础**：  
   由于 `LoggerService` 和 `MessageFormatterService` 都被 `@Injectable()` 装饰器标记，且都注册在 `app.module.ts` 的 `providers` 中，Nest 会自动识别它们的依赖关系。

2. **注入过程**：  
   当 `LoggerService` 需要 `MessageFormatterService` 时，Nest 的依赖注入容器会自动创建 `MessageFormatterService` 的实例，并将其传入 `LoggerService` 的构造函数中。

3. **使用限制**：  
   被注入的服务（如 `MessageFormatterService`）必须在当前模块或父模块的 `providers` 中注册（通过 CLI 生成时已自动完成）。


### 测试使用
在其他组件（如 `AppController`）中调用 `LoggerService` 的 `log` 方法，会间接使用 `MessageFormatterService`：

```typescript
// src/app.controller.ts
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { LoggerService } from './logger/logger.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly loggerService: LoggerService,
  ) {}

  @Get()
  getHello(): string {
    // 调用 LoggerService，会自动使用 MessageFormatterService
    this.loggerService.log('Hello from AppController');
    return this.appService.getHello();
  }
}
```

启动应用后访问 `http://localhost:3000`，控制台会输出格式化后的日志（包含时间戳），说明依赖注入成功。


### `@nestjs/config` 是 NestJS 官方提供的配置管理模块，专门用于处理应用程序的配置信息（如环境变量、配置文件等），支持 `.env` 文件解析、配置验证、多环境配置等功能，是开发中常用的模块。


### 能否通过指令添加？
可以！`@nestjs/config` 可以通过 Nest CLI 的 `nest add` 指令快速添加到项目中，该指令会自动完成：  
- 安装 `@nestjs/config` 依赖  
- 自动在根模块（`app.module.ts`）中导入 `ConfigModule`  
- 基本配置初始化  


### 具体步骤：

#### 1. 通过指令添加模块
在项目根目录执行以下命令：
```bash
nest add @nestjs/config
```

执行后，CLI 会自动完成：  
- 安装 `@nestjs/config` 及其依赖（如 `dotenv`，用于解析 `.env` 文件）  
- 修改 `app.module.ts`，自动导入并注册 `ConfigModule`  


#### 2. 自动生成的配置（`app.module.ts` 变化）
添加后，`app.module.ts` 会自动引入 `ConfigModule` 并全局注册，默认内容如下：
```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'; // 自动导入
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LoggerService } from './logger/logger.service';
import { MessageFormatterService } from './message-formatter/message-formatter.service';

@Module({
  imports: [
    ConfigModule.forRoot(), // 自动添加：初始化配置模块
  ],
  controllers: [AppController],
  providers: [AppService, LoggerService, MessageFormatterService],
})
export class AppModule {}
```

`ConfigModule.forRoot()` 的作用：  
- 默认加载项目根目录的 `.env` 文件（如果存在）  
- 将配置信息注入到 Nest 的依赖注入系统中  
- 允许通过 `ConfigService` 在整个应用中获取配置  


### 基本使用方法

#### 1. 创建 `.env` 文件
在项目根目录创建 `.env` 文件，定义环境变量：
```env
# .env 文件
PORT=3000
DATABASE_URL=postgres://user:password@localhost:5432/mydb
APP_NAME=MyNestApp
```


#### 2. 通过 `ConfigService` 获取配置
在任何服务或控制器中，通过依赖注入 `ConfigService` 来获取配置值：

```typescript
// 例如在 AppService 中使用
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config'; // 导入 ConfigService

@Injectable()
export class AppService {
  // 注入 ConfigService
  constructor(private configService: ConfigService) {}

  getHello(): string {
    // 获取 .env 中的配置
    const appName = this.configService.get<string>('APP_NAME'); // 获取字符串配置
    const port = this.configService.get<number>('PORT', 3000); // 第二个参数为默认值

    return `Hello from ${appName}! Running on port ${port}`;
  }
}
```


#### 3. 高级配置（可选）
`ConfigModule.forRoot()` 支持更多配置项，例如：
```typescript
ConfigModule.forRoot({
  envFilePath: '.development.env', // 指定环境文件路径（如区分开发/生产环境）
  isGlobal: true, // 全局注册，无需在其他模块重复导入
  ignoreEnvFile: process.env.NODE_ENV === 'production', // 生产环境不加载 .env 文件
  validationSchema: Joi.object({ // 使用 Joi 验证配置（需安装 joi）
    PORT: Joi.number().default(3000),
    DATABASE_URL: Joi.string().required(),
  }),
})
```


### 总结
- `@nestjs/config` 是处理配置的核心模块，支持 `.env` 文件、环境变量等  
- 可以通过 `nest add @nestjs/config` 指令快速添加，自动完成依赖安装和模块注册  
- 通过 `ConfigService` 可以在应用中便捷地获取配置，支持类型转换和默认值  
- 适合管理多环境配置、敏感信息（如数据库密码）等场景  

使用时，建议结合 `.env` 文件和 `ConfigService`，让配置管理更规范、灵活。


### Nest CLI 并没有专门的指令可以直接添加 `load: [appConfig, typeOrmConfig, authConfig]` 这类配置内容，因为这属于 **项目自定义配置逻辑**（不同项目的配置结构和内容差异很大），需要手动编写和配置。

不过，我们可以通过手动方式实现这种「加载多个配置文件」的需求，步骤如下：


### 步骤 1：创建配置文件目录和文件
在 `src` 下新建 `config` 目录，然后创建多个配置文件（按功能拆分）：

```
src/
├── config/
│   ├── app.config.ts      # 应用基础配置
│   ├── type-orm.config.ts # 数据库配置
│   └── auth.config.ts     # 认证相关配置
```


### 步骤 2：编写配置文件内容
每个配置文件导出一个「配置函数」，函数可以返回配置对象，也可以依赖 `ConfigService` 读取其他配置（支持动态配置）。

#### 示例：`app.config.ts`
```typescript
import { registerAs } from '@nestjs/config';

// 使用 registerAs 为配置命名（便于后续引用）
export default registerAs('app', () => ({
  name: process.env.APP_NAME || 'MyApp',
  port: parseInt(process.env.PORT || '3000', 10),
  environment: process.env.NODE_ENV || 'development',
}));
```

#### 示例：`type-orm.config.ts`
```typescript
import { registerAs } from '@nestjs/config';

export default registerAs('database', () => ({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'mydb',
  synchronize: process.env.NODE_ENV !== 'production', // 生产环境关闭自动同步
}));
```

#### 示例：`auth.config.ts`
```typescript
import { registerAs } from '@nestjs/config';

export default registerAs('auth', () => ({
  jwtSecret: process.env.JWT_SECRET || 'secret-key',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d',
}));
```


### 步骤 3：在 `ConfigModule` 中加载这些配置
修改 `app.module.ts`，在 `ConfigModule.forRoot()` 中通过 `load` 选项导入上述配置：

```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
// 导入自定义配置
import appConfig from './config/app.config';
import typeOrmConfig from './config/type-orm.config';
import authConfig from './config/auth.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      // 加载多个配置文件
      load: [appConfig, typeOrmConfig, authConfig],
      isGlobal: true, // 全局生效，其他模块无需重复导入
      envFilePath: '.env', // 加载 .env 文件（可选）
    }),
  ],
  // ...其他配置
})
export class AppModule {}
```


### 步骤 4：使用配置
通过 `ConfigService` 可以按「命名空间」获取对应配置（命名空间即 `registerAs` 的第一个参数）：

```typescript
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SomeService {
  constructor(private configService: ConfigService) {}

  getConfig() {
    // 获取 app 配置
    const appName = this.configService.get('app.name');
    const port = this.configService.get('app.port');

    // 获取 database 配置
    const dbHost = this.configService.get('database.host');

    // 获取 auth 配置
    const jwtSecret = this.configService.get('auth.jwtSecret');

    return { appName, port, dbHost, jwtSecret };
  }
}
```


### 总结
- Nest CLI 没有自动生成 `load` 配置的指令（因为配置内容高度自定义），但可以手动按上述步骤实现。
- 核心是通过 `registerAs` 函数创建命名空间配置，再通过 `ConfigModule.forRoot({ load: [...] })` 加载。
- 这种方式的优势是：配置按功能拆分、便于维护，且支持动态读取环境变量。

如果需要更严格的配置校验，还可以结合 `Joi` 对配置进行验证（在 `ConfigModule.forRoot()` 中添加 `validationSchema` 选项）。


### `class-validator` 是一个用于数据验证的第三方库（常与 `class-transformer` 配合使用），Nest CLI 并没有专门的指令来自动添加这个依赖或配置其相关内容。需要通过 **包管理器手动安装**，并手动编写验证逻辑。


### 具体步骤：

#### 1. 安装依赖
`class-validator` 通常需要与 `class-transformer` 一起使用（NestJS 中常用这对组合进行数据验证），通过包管理器安装：

```bash
# 使用 npm
npm install class-validator class-transformer

# 使用 yarn
yarn add class-validator class-transformer

# 使用 pnpm
pnpm add class-validator class-transformer
```


#### 2. 编写验证 Schema（示例）
你提到的 `appConfigSchema` 通常用于验证配置的合法性。不过需要注意：  
`ConfigModule` 的 `validationSchema` 更常用 **Joi** 库（而非 `class-validator`）来定义，因为 Joi 更适合对原始配置对象（如环境变量解析后的对象）进行验证。

如果确实需要使用 `class-validator` 进行配置验证，可以这样做：

##### ① 创建配置验证类（使用 `class-validator` 装饰器）
```typescript
// src/config/app-config.schema.ts
import { IsString, IsNumber, IsEnum, Min } from 'class-validator';

export enum Environment {
  Development = 'development',
  Production = 'production',
  Test = 'test',
}

export class AppConfigSchema {
  @IsString()
  APP_NAME: string;

  @IsNumber()
  @Min(1024)
  PORT: number;

  @IsEnum(Environment)
  NODE_ENV: Environment;
}
```

##### ② 在 `ConfigModule` 中使用（结合 `class-transformer`）
```typescript
// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import appConfig from './config/app.config';
import typeOrmConfig from './config/type-orm.config';
import authConfig from './config/auth.config';
import { AppConfigSchema } from './config/app-config.schema';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, typeOrmConfig, authConfig],
      // 使用 class-validator 进行验证
      validate: (config) => {
        // 将原始配置对象转换为验证类实例
        const validatedConfig = plainToInstance(AppConfigSchema, config, {
          enableImplicitConversion: true, // 自动转换类型（如字符串转数字）
        });
        // 执行验证
        const errors = validate(validatedConfig);
        if (errors.length > 0) {
          throw new Error(`配置验证失败: ${JSON.stringify(errors)}`);
        }
        return validatedConfig;
      },
    }),
  ],
})
export class AppModule {}
```


### 补充说明：
- **为什么不用 `class-validator` 作为 `validationSchema`？**  
  `ConfigModule` 的 `validationSchema` 选项更推荐使用 Joi（需安装 `joi` 库），因为 Joi 专为对象结构验证设计，语法更简洁，例如：
  ```typescript
  import * as Joi from 'joi';

  const appConfigSchema = Joi.object({
    APP_NAME: Joi.string().required(),
    PORT: Joi.number().min(1024).default(3000),
    NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  });

  // 在 ConfigModule 中使用
  ConfigModule.forRoot({
    validationSchema: appConfigSchema,
    validationOptions: { abortEarly: true },
  });
  ```

- **`class-validator` 的典型用途**：  
  它更适合用于 **DTO（数据传输对象）** 的验证，例如接口请求参数验证，配合 NestJS 的 `@Body()`、`@Query()` 等装饰器使用。


### 总结：
- `class-validator` 需通过包管理器手动安装（无 Nest 指令）。
- 配置 `ConfigModule` 的验证逻辑（无论是用 `class-validator` 还是 Joi）都需要手动编写，Nest CLI 不会自动生成。
- 推荐使用 Joi 处理 `ConfigModule` 的配置验证，`class-validator` 更适合 DTO 验证场景。


### Nest CLI 提供了专门的指令可以自动生成实体类（`entity`），并自动更新对应的模块（如 `TaskModule`）的 `TypeOrmModule.forFeature()` 配置。不过，`AppModule` 中的 `entities` 数组通常需要手动维护（或通过配置自动加载），这部分不会被指令自动修改。


### 具体步骤：使用 Nest CLI 生成 `Task` 实体

#### 1. 生成实体类（`task.entity.ts`）
在终端执行以下指令，生成 `Task` 实体：
```bash
# 语法：nest generate entity [实体名] [可选：模块路径]
nest g entity tasks/task --no-spec
```
- `g entity` 是 `generate entity` 的缩写，用于生成实体；
- `tasks/task` 表示在 `src/tasks` 目录下生成 `task.entity.ts`（若 `tasks` 目录不存在会自动创建）；
- `--no-spec` 表示不生成测试文件（可选，根据需要添加）。


#### 2. 指令自动完成的操作：
执行指令后，Nest CLI 会自动完成以下工作：
##### ① 创建实体文件
在 `src/tasks` 目录下生成 `task.entity.ts`，默认内容如下（包含基础的 `@Entity()` 装饰器）：
```typescript
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  // 可以手动添加其他字段（如 title、status 等）
  @Column()
  title: string;

  @Column({ default: 'pending' })
  status: string;
}
```

##### ② 自动更新 `TaskModule`
如果 `TaskModule` 已存在（位于 `src/tasks/tasks.module.ts`），指令会自动将 `Task` 实体添加到 `TypeOrmModule.forFeature()` 中：
```typescript
// 生成实体后，tasks.module.ts 会自动更新
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from './task.entity'; // 自动导入实体
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Task])], // 自动添加实体到 forFeature
  providers: [TasksService],
  controllers: [TasksController],
})
export class TasksModule {}
```

如果 `TaskModule` 不存在，指令会自动创建 `TasksModule` 并完成上述配置。


#### 3. 关于 `AppModule` 的 `entities` 数组
指令**不会自动修改 `AppModule` 中的 `entities: [Task, User, TaskLabel]`**，需要手动维护，原因是：
- `AppModule` 的 `entities` 用于全局声明需要 TypeORM 管理的实体（主要用于数据库表同步），属于全局配置，Nest CLI 不会自动推断哪些实体需要加入；
- 替代方案：可以在 `TypeOrmModule.forRootAsync()` 中启用 `autoLoadEntities: true`，让 TypeORM 自动加载所有通过 `forFeature()` 注册的实体，无需手动在 `AppModule` 中声明：
  ```typescript
  // AppModule 中
  TypeOrmModule.forRootAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: (configService: TypedConfigService) => ({
      ...configService.get('database'),
      autoLoadEntities: true, // 启用自动加载实体（推荐）
      // entities: [Task, User, TaskLabel], // 可以注释掉，由 autoLoadEntities 替代
    }),
  })
  ```
  启用后，所有通过 `forFeature()` 注册的实体（如 `TaskModule` 中的 `Task`）会被自动识别，无需手动添加到 `AppModule` 的 `entities` 数组。


### 总结
- Nest CLI 指令 `nest g entity` 可以**自动生成实体类**，并**自动将实体添加到对应模块的 `TypeOrmModule.forFeature()` 中**（如 `TaskModule`）；
- `AppModule` 的 `entities` 数组需要手动维护，但推荐通过 `autoLoadEntities: true` 自动加载，避免手动配置；
- 对于 `TaskLabel` 实体，执行相同指令即可（`nest g entity tasks/task-label --no-spec`），会自动更新 `TaskModule` 的 `forFeature` 配置。

这种方式大幅减少了手动创建实体和修改模块配置的工作量，是 Nest 开发中的最佳实践。