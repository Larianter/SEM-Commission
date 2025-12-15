import { Migration } from '@mikro-orm/migrations';

export class Migration20251215185746 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table \`user\` (\`id\` integer not null primary key autoincrement, \`username\` text not null, \`password\` text not null, \`status\` text check (\`status\` in ('pending', 'active', 'locked')) not null, \`role\` text check (\`role\` in ('admin', 'store')) not null);`);

    this.addSql(`create table \`store\` (\`id\` integer not null primary key autoincrement, \`store_name\` text not null, \`lat\` integer not null, \`lon\` integer not null, \`owner_id\` integer not null, constraint \`store_owner_id_foreign\` foreign key(\`owner_id\`) references \`user\`(\`id\`) on update cascade);`);
    this.addSql(`create index \`store_owner_id_index\` on \`store\` (\`owner_id\`);`);

    this.addSql(`create table \`product\` (\`gtin\` integer not null primary key autoincrement, \`product_name\` text not null, \`price\` integer not null, \`date\` datetime not null, \`reduction\` integer not null, \`store_id\` integer not null, constraint \`product_store_id_foreign\` foreign key(\`store_id\`) references \`store\`(\`id\`) on update cascade);`);
    this.addSql(`create index \`product_store_id_index\` on \`product\` (\`store_id\`);`);
  }

}
