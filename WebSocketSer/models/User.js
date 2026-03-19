import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../db.js';

// export const User = sequelize.define(
//   'Users',
//   {
//     id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
//     name: { type: DataTypes.STRING, unique: true, allowNull: false },
//     password: { type: DataTypes.STRING, allowNull: false },
//     createdAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
//   },
//   {
//     timestamps: false,
//   },
// );

// 1️⃣ Создаем класс с типами
// class User extends Model<
//   InferAttributes<User>, // Описывает атрибуты (поля БД)
//   InferCreationAttributes<User> // Описывает атрибуты при создании (не обязательные поля)
// > {
//   public id?: number;
//   public name!: string;
//   public password!: string;
//   public createdAt?: Date;
// }

class User extends Model {}

// 2️⃣ Определяем модель
User.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, unique: true, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },
    createdAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  },
  {
    sequelize,
    tableName: 'Users',
    timestamps: false,
  },
);

// 3️⃣ Экспортируем
export default User;
