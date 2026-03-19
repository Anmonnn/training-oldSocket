import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../db.js';

// export const Chat = sequelize.define(
//   'Chats',
//   {
//     id: {
//       type: DataTypes.INTEGER,
//       primaryKey: true,
//       autoIncrement: true,
//     },
//     name: {
//       type: DataTypes.STRING,
//       allowNull: false,
//       unique: true,
//     },
//   },
//   {
//     timestamps: false,
//   },
// );

// -----------------------------------------------------

// class Chat extends Model<InferAttributes<Chat>, InferCreationAttributes<Chat>> {
//   public id?: number;
//   public name!: string;
// }

class Chat extends Model {}

Chat.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, unique: true, allowNull: false },
  },
  {
    sequelize,
    tableName: 'Chats',
    timestamps: false,
  },
);

export default Chat;
