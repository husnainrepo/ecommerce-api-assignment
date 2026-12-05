
import { EntitySchema } from "typeorm";

const User = new EntitySchema({
    name: "User",
    tableName: "users",

    columns: {
        id: {
            primary: true,
            type: "int",
            generated: true
        },

        name: {
            type: "varchar",
            length: 100
        },

        email: {
            type: "varchar",
            length: 150,
            unique: true
        },

        password: {
            type: "varchar",
            length: 255
        },

        createdAt: {
            type: "timestamp",
            createDate: true
        }
    }
});

export default User;
