import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
  } from 'typeorm';
  
  @Entity('users')
  export class UserEntity {
    @PrimaryGeneratedColumn('uuid')
    id!: string;
  
    @Column({ unique: true, length: 30 })
    username!: string;
  
    @Column({ unique: true, length: 255 })
    email!: string;
  
    @Column({ select: false })
    passwordHash!: string;
  
    @Column({ type: 'text', nullable: true })
    bio!: string | null;
  
    @Column({ type: 'text', nullable: true })
    avatarUrl!: string | null;
  
    @CreateDateColumn()
    createdAt!: Date;
  
    @UpdateDateColumn()
    updatedAt!: Date;
  }