import { MigrationInterface, QueryRunner } from 'typeorm';

export class Initial1782393901469 implements MigrationInterface {
    name = 'Initial1782393901469';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query('CREATE TYPE "public"."SystemActions_type_enum" AS ENUM(\'PASSWORD_RESET\')');
        await queryRunner.query(
            'CREATE TABLE "SystemActions" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "userId" integer NOT NULL, "type" "public"."SystemActions_type_enum" NOT NULL, "payload" jsonb, "expiresAt" TIMESTAMP NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_c0f1053f61ab195b803cf20b3c5" PRIMARY KEY ("id"))'
        );
        await queryRunner.query('CREATE TYPE "public"."Users_status_enum" AS ENUM(\'ACTIVE\', \'BLOCKED\')');
        await queryRunner.query(
            'CREATE TABLE "Users" ("id" SERIAL NOT NULL, "status" "public"."Users_status_enum" NOT NULL DEFAULT \'ACTIVE\', "email" character varying NOT NULL, "firstName" character varying NOT NULL, "lastName" character varying NOT NULL, "avatarPath" character varying NOT NULL, "passwordHash" character varying NOT NULL, "salt" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_3c3ab3f49a87e6ddb607f3c4945" UNIQUE ("email"), CONSTRAINT "PK_16d4f7d636df336db11d87413e3" PRIMARY KEY ("id"))'
        );
        await queryRunner.query(
            'CREATE TABLE "Roles" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "permissions" jsonb NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_efba48c6a0c7a9b6260f771b165" PRIMARY KEY ("id"))'
        );
        await queryRunner.query(
            'CREATE TABLE "Admins" ("id" SERIAL NOT NULL, "roleId" integer NOT NULL, "email" character varying NOT NULL, "firstName" character varying NOT NULL, "lastName" character varying NOT NULL, "passwordHash" character varying NOT NULL, "salt" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_5dd3e67c7838483da1149025c32" UNIQUE ("email"), CONSTRAINT "PK_519fa28e9620ff7e67759daa754" PRIMARY KEY ("id"))'
        );
        await queryRunner.query(
            'ALTER TABLE "SystemActions" ADD CONSTRAINT "FK_b791a717956714956948e266f36" FOREIGN KEY ("userId") REFERENCES "Users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION'
        );
        await queryRunner.query(
            'ALTER TABLE "Admins" ADD CONSTRAINT "FK_6f453eaf73a35a444c45e2b9c34" FOREIGN KEY ("roleId") REFERENCES "Roles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION'
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query('ALTER TABLE "Admins" DROP CONSTRAINT "FK_6f453eaf73a35a444c45e2b9c34"');
        await queryRunner.query('ALTER TABLE "SystemActions" DROP CONSTRAINT "FK_b791a717956714956948e266f36"');
        await queryRunner.query('DROP TABLE "Admins"');
        await queryRunner.query('DROP TABLE "Roles"');
        await queryRunner.query('DROP TABLE "Users"');
        await queryRunner.query('DROP TYPE "public"."Users_status_enum"');
        await queryRunner.query('DROP TABLE "SystemActions"');
        await queryRunner.query('DROP TYPE "public"."SystemActions_type_enum"');
    }
}
