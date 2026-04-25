import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("auths","postgres","1234",{
    host:"localhost",
    dialect:"postgres",
    port:5432,
})