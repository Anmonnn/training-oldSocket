import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../db.js';

// export const Messages = sequelize.define(
//   'Messages',
//   {
//     id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
//     chatId: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//       references: { model: 'Chats', key: 'id' },
//     },
//     sender: { type: DataTypes.STRING, allowNull: false },
//     text: { type: DataTypes.STRING, allowNull: false },
//     createdAt: {
//       type: DataTypes.DATE,
//       defaultValue: DataTypes.NOW,
//       allowNull: false,
//     },
//   },
//   {
//     timestamps: false,
//   },
// );

// class Messages extends Model<
//   InferAttributes<Messages>,
//   InferCreationAttributes<Messages>
// > {
//   public id?: number;
//   public chatId!: number;
//   public sender!: string;
//   public text!: string;
//   public createdAt?: Date;
// }

class Messages extends Model {}

Messages.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    chatId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'Chats', key: 'id' },
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'Users', key: 'id' },
    },
    text: { type: DataTypes.TEXT, allowNull: false },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'Messages',
    timestamps: false,
  },
);

export default Messages;
