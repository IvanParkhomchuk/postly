import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';
import { SignUpDto } from '../auth/dto/sign-up.dto';

@Injectable()
export class UsersRepository extends Repository<UserEntity> {
  constructor(private dataSource: DataSource) {
    super(UserEntity, dataSource.createEntityManager());
  }

  async createUser(userCredentials: SignUpDto): Promise<UserEntity> {
    const { username, password } = userCredentials;

    const user = this.create({
      username,
      password,
    });

    await this.save(user);

    return user;
  }
}
