const { PrismaClient } = require('./app/generated/prisma');
const client = new PrismaClient({
    datasource: {
        url: "mysql://root:@localhost:3306/plat_info"
    }
});
console.log("Client created successfully");
client.$disconnect();
