import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
  IsNumber, // 1. IMPORT
  IsInt,      // 2. IMPORT
  Min,        // 3. IMPORT
  Max,        // 4. IMPORT
  IsUrl,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

class BookRelationDto {
  @ApiProperty({ example: 'John Doe' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;
}

export class CreateBookDto {
  @ApiProperty({ example: 'The Great Book', description: 'Title of the book' })
  @IsNotEmpty()
  @MaxLength(300)
  title: string;

  @ApiPropertyOptional({
    example: 'A short description',
    description: 'Book description',
  })
  @IsOptional()
  @MaxLength(2000)
  description?: string;

  @ApiPropertyOptional({
    example: '/uploads/cover-123.jpg',
    description: 'Relative path to cover image',
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  image?: string;

  @ApiPropertyOptional({
    example: 'https://example.com/great-book',
    description: 'External link for the book (info, preview, etc.)',
  })
  @IsOptional()
  @IsString()
  @IsUrl({ require_protocol: true }, { message: 'link must be a valid URL with protocol' })
  @MaxLength(1000)
  link?: string;

  // --- ADD THIS PROPERTY ---
  @ApiPropertyOptional({
    example: 2005,
    description: 'Publication year',
  })
  @IsOptional()
  @IsNumber()
  @IsInt()
  @Min(1000)
  @Max(2100)
  year?: number;
  // -------------------------

  @ApiPropertyOptional({
    description: 'Author object',
    example: { name: 'John Doe' },
  })
  @IsOptional()
  @ValidateNested()
  @Type(() => BookRelationDto)
  author?: BookRelationDto;

  @ApiPropertyOptional({
    description: 'Category object',
    example: { name: 'Fiction' },
  })
  @IsOptional()
  @ValidateNested()
  @Type(() => BookRelationDto)
  category?: BookRelationDto;
}