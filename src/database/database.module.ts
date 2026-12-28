import { Logger, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

const logger = new Logger('DatabaseModule');

@Module({
  imports: [
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const uri = config.get<string>('MONGODB_URI')?.trim();
        if (!uri) {
          throw new Error(
            'MONGODB_URI is required. Set it in your local .env file.',
          );
        }

        return {
          uri,
          // Await Nest's connection here to sanitize failures before retry logging.
          lazyConnection: true,
          retryAttempts: 0,
          connectionFactory: async (connection: Connection) => {
            connection.on('connected', () => logger.log('MongoDB connected'));
            connection.on('disconnected', () =>
              logger.warn('MongoDB disconnected'),
            );
            connection.on('error', () =>
              logger.error('MongoDB connection error'),
            );
            try {
              return await connection.asPromise();
            } catch {
              throw new Error(
                'MongoDB connection failed. Check MONGODB_URI and Atlas network access.',
              );
            }
          },
        };
      },
    }),
  ],
})
export class DatabaseModule {}
