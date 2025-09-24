import { Table, Column, Model, PrimaryKey, Default, DataType, BeforeCreate } from 'sequelize-typescript';
import * as bcrypt from 'bcrypt';

@Table
export class User extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID })
  id: string;

  @Column
  name: string;

  @Column({ unique: true })
  email: string;

  @Column
  password: string;

  // Hook: Parolni hash qilish (tuzatilgan)
  @BeforeCreate
  static async hashPassword(instance: User) {
    if (instance.password) {
      const salt = await bcrypt.genSalt(10);
      instance.setDataValue('password', await bcrypt.hash(instance.password, salt));  // <-- setDataValue ishlatish
    }
  }
}