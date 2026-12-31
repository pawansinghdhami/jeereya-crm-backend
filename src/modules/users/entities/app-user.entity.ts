import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({
  schema: 'jeereya-crm',
  name: 'app_users',
})
export class AppUser {
  @PrimaryGeneratedColumn('uuid', {
    name: 'app_user_id',
  })
  appUserId!: string;

  @Column({
    type: 'timestamptz',
    name: 'created_at_dtm',
    insert: false,
    update: false,
  })
  createdAtDtm!: Date;

  @Column({
    type: 'timestamptz',
    name: 'updated_at_dtm',
    insert: false,
    update: false,
  })
  updatedAtDtm!: Date;

  @Column({
    type: 'varchar',
    length: 150,
    name: 'first_name',
  })
  firstName!: string;

  @Column({
    type: 'varchar',
    length: 150,
    name: 'last_name',
  })
  lastName!: string;

  @Column({
    type: 'varchar',
    length: 255,
    name: 'email_addr',
    unique: true,
  })
  emailAddr!: string;

  @Column({
    type: 'varchar',
    length: 255,
    name: 'password_hash',
    select: false,
  })
  passwordHash!: string;

  @Column({
    type: 'boolean',
    name: 'is_email_verified',
    default: false,
  })
  is_email_verified!: boolean;

  @Column({
    type: 'varchar',
    length: 20,
    name: 'user_status',
    default: 'ACTIVE',
  })
  userStatus!: string;
}
