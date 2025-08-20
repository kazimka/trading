const prisma = require('../prismaClient');

async function buy(req, res) {
    const { userId, shareSymbol, quantity } = req.body;

    try {
      const share = await prisma.share.findUnique({ where: { symbol: shareSymbol } });
  
      if (!share || share.quantity < quantity) {
        return res.status(400).json({ error: 'Not enough shares available' });
      }
  
      await prisma.$transaction(async (prisma) => {
        // Deduct shares
        await prisma.share.update({
          where: { symbol: shareSymbol },
          data: { quantity: { decrement: quantity } }
        });
  
        const portfolioEntry = await prisma.userPortfolio.findUnique({
          where: { userId_shareSymbol: { userId: userId, shareSymbol: shareSymbol } },
        });
        
        if (portfolioEntry) {
          // If the entry exists, update it
          await prisma.userPortfolio.update({
            where: { userId_shareSymbol: { userId: userId, shareSymbol: shareSymbol } },
            data: { quantity: { increment: quantity } },
          });
        } else {
          // If no entry exists, create a new one
          await prisma.userPortfolio.create({
            data: {
              userId: userId,
              shareSymbol: shareSymbol,
              quantity: quantity,
            },
          });
        }
        await prisma.transaction.create({
          data: {
            userId: userId,
            shareSymbol: shareSymbol,
            type: 'BUY',
            quantity: quantity,
            price: share.price,
            // createdAt is auto-set by Prisma
          },
        });
      });
  
      res.status(200).json({ message: 'Shares purchased successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Database operation failed' });
    }
}

async function sell(req, res) {
    const { userId, shareSymbol, quantity } = req.body;
  
    try {
      // Check if the user owns enough shares to sell
      const portfolioEntry = await prisma.userPortfolio.findUnique({
        where: { userId_shareSymbol: { userId: userId, shareSymbol: shareSymbol } },
      });
  
      if (!portfolioEntry || portfolioEntry.quantity < quantity) {
        return res.status(400).json({ error: 'Not enough shares in portfolio to sell' });
      }
      const share = await prisma.share.findUnique({ where: { symbol: shareSymbol } });

if (!share) {
  return res.status(404).json({ error: 'Share not found' });
}

      await prisma.$transaction(async (prisma) => {
        // Increase the quantity of shares in the Share table
        await prisma.share.update({
          where: { symbol: shareSymbol },
          data: { quantity: { increment: quantity } },
        });
  
        // Update the user's portfolio
        if (portfolioEntry.quantity === quantity) {
          // If the user is selling all their shares, delete the portfolio entry
          await prisma.userPortfolio.delete({
            where: { userId_shareSymbol: { userId: userId, shareSymbol: shareSymbol } },
          });
        } else {
          // Otherwise, decrement the share quantity in the portfolio
          await prisma.userPortfolio.update({
            where: { userId_shareSymbol: { userId: userId, shareSymbol: shareSymbol } },
            data: { quantity: { decrement: quantity } },
          });
        }
        await prisma.transaction.create({
            data: {
              userId: userId,
              shareSymbol: shareSymbol,
              type: 'SELL',
              quantity: quantity,
              price: share.price,
            },
          });
      });
      
      
      res.status(200).json({ message: 'Shares sold successfully' });
    } catch (error) {
        console.error(error);
      
      res.status(500).json({ error: 'Database operation failed' });
    }
}

module.exports = {
  buy,
  sell
};