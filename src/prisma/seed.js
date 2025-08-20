
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  const shares = [
    { symbol: 'ABC', quantity: 1000, price: 150.00 },
    { symbol: 'DEF', quantity: 800, price: 120.00 },
    { symbol: 'GHI', quantity: 600, price: 300.00 },
    { symbol: 'JKL', quantity: 500, price: 250.00 },
    { symbol: 'MNO', quantity: 700, price: 180.00 }, // Example share
    { symbol: 'XYZ', quantity: 500, price: 200.00 }   // Another example share
  ];

  for (const share of shares) {
    await prisma.share.create({ data: share });
  }
  const userPortfolios = [
    { userId: 'user1', shareSymbol: 'ABC', quantity: 10 },
  { userId: 'user2', shareSymbol: 'DEF', quantity: 15 },
  { userId: 'user3', shareSymbol: 'GHI', quantity: 20 },
  { userId: 'user4', shareSymbol: 'JKL', quantity: 5 },
  { userId: 'user5', shareSymbol: 'MNO', quantity: 10 }
  ];
  
  for (const portfolio of userPortfolios) {
    await prisma.userPortfolio.create({ data: portfolio });
  }

  const transactions = [
    { userId: 'user1', shareSymbol: 'ABC', type: 'BUY', quantity: 10, price: 150.00 },
    { userId: 'user2', shareSymbol: 'DEF', type: 'SELL', quantity: 5, price: 120.00 },
    { userId: 'user3', shareSymbol: 'GHI', type: 'BUY', quantity: 20, price: 300.00 },
    { userId: 'user4', shareSymbol: 'JKL', type: 'SELL', quantity: 3, price: 250.00 },
    { userId: 'user5', shareSymbol: 'MNO', type: 'BUY', quantity: 7, price: 180.00 },
    // ... add more if needed
  ];

  for (const transaction of transactions) {
    await prisma.transaction.create({ data: transaction });
  }

}
  main()
    .catch(e => {
      console.error(e);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });