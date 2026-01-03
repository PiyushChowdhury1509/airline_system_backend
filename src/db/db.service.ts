import { Injectable, OnModuleInit } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

@Injectable()
export class DbService implements OnModuleInit {
  private pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  db = drizzle(this.pool);

  async onModuleInit() {
    try {
      console.log('db string: ', process.env.DATABASE_URL);
      await this.db.execute('select 1');
      console.log('Database connected successfully');
    } catch (e) {
      console.error('Database connection failed', e);
      process.exit(1);
    }
  }
}
