import { ApiHideProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty } from "class-validator";
import { Recado } from "../../recados/entities/recado.entity";
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


@Entity()
export class Pessoa {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @Column({length: 255})
  @IsNotEmpty()
  passwordHash!: string;

  @Column({length: 100})
  @IsNotEmpty()
  nome!: string;

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updatedAt?: Date;

  @ApiHideProperty()
  @OneToMany(() => Recado, (recado) => recado.de)
  recadosEnviados!: Recado[];

  @ApiHideProperty()
  @OneToMany(() => Recado, (recado) => recado.para)
  recadosRecebidos!: Recado[];

  @Column({ default: true })
  active!: boolean;

}

