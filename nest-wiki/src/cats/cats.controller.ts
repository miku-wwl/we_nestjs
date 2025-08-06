// cats.controller.ts
import { Controller, Get, HttpCode, Post, Query, Redirect, Param, Body } from '@nestjs/common';
import { CreateCatDto } from './create-cat.dto';

@Controller('cats')
export class CatsController {
    @Post()
    create(): string {
        return 'This action adds a new cat';
    }

    @Get()
    findAll(): string {
        return 'This action returns all cats';
    }

    @Get('ab*cd')
    findAlls() {
        return 'This route uses a wildcard';
    }

    @Post('ab*cd')
    @HttpCode(204)
    creates() {
        return 'This action adds a new cat';
    }

    @Get('docs')
    @Redirect('https://docs.nestjs.com', 302)
    getDocs(@Query('version') version) {
        if (version && version === '5') {
            return { url: 'https://docs.nestjs.com/v5/' };
        }
    }

    @Get(':id')
    findOne(@Param() params): string {
        console.log(params.id);
        return `This action returns a #${params.id} cat`;
    }


    @Get('async')
    async findAllss(): Promise<any[]> {
        return [];
    }

    // cats.controller.ts
    @Post('createss')
    async createss(@Body() createCatDto: CreateCatDto) {
        return `This action adds a new cat ${createCatDto.age}`;
    }
}