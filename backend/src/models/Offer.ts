import { DataTypes, type Model } from 'sequelize';
import sequelizeConnection from '../conf/sequelize.connection.ts';

interface Oferta extends Model {
  id: number;
  name: string;
  code: string;
  discountPercentage: number;
  isUsed: boolean;
}

const Offer = sequelizeConnection.getSequelize().define<Oferta>('Offer', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
    set(valor: string) {
      this.setDataValue('name', typeof valor === 'string' ? valor.trim() : valor);
    },
    validate: { len: [1, 255] }
  },
  code: {
    type: DataTypes.STRING(6),
    allowNull: false,
    unique: true,
    validate: { is: /^[0-9]{6}$/ }
  },
  discountPercentage: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { isInt: true, min: 1, max: 100 }
  },
  isUsed: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  }
}, { timestamps: false });

export default Offer;
