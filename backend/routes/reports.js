const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Customer = require('../models/Customer');
const auth = require('../middleware/auth');
const moment = require('moment');

const router = express.Router();

// Get sales summary
router.get('/sales-summary', auth, async (req, res) => {
  try {
    const { period = 'month' } = req.query;
    
    let startDate, endDate;
    const now = moment();
    
    switch (period) {
      case 'day':
        startDate = now.startOf('day').toDate();
        endDate = now.endOf('day').toDate();
        break;
      case 'week':
        startDate = now.startOf('week').toDate();
        endDate = now.endOf('week').toDate();
        break;
      case 'month':
        startDate = now.startOf('month').toDate();
        endDate = now.endOf('month').toDate();
        break;
      case 'year':
        startDate = now.startOf('year').toDate();
        endDate = now.endOf('year').toDate();
        break;
      default:
        startDate = now.startOf('month').toDate();
        endDate = now.endOf('month').toDate();
    }

    const orders = await Order.find({
      orderDate: { $gte: startDate, $lte: endDate },
      status: { $ne: 'Cancelled' }
    });

    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    const pendingOrders = await Order.countDocuments({ status: 'Pending' });
    const approvedOrders = await Order.countDocuments({ status: 'Approved' });
    const shippedOrders = await Order.countDocuments({ status: 'Shipped' });
    const deliveredOrders = await Order.countDocuments({ status: 'Delivered' });

    res.json({
      totalOrders,
      totalRevenue,
      pendingOrders,
      approvedOrders,
      shippedOrders,
      deliveredOrders,
      period,
      dateRange: {
        start: startDate,
        end: endDate
      }
    });
  } catch (error) {
    console.error('Get sales summary error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get sales trends
router.get('/sales-trends', auth, async (req, res) => {
  try {
    const { days = 30 } = req.query;
    const startDate = moment().subtract(days, 'days').startOf('day').toDate();
    const endDate = moment().endOf('day').toDate();

    const orders = await Order.find({
      orderDate: { $gte: startDate, $lte: endDate },
      status: { $ne: 'Cancelled' }
    }).sort({ orderDate: 1 });

    // Group by date
    const trends = {};
    orders.forEach(order => {
      const date = moment(order.orderDate).format('YYYY-MM-DD');
      if (!trends[date]) {
        trends[date] = { date, revenue: 0, orders: 0 };
      }
      trends[date].revenue += order.totalAmount;
      trends[date].orders += 1;
    });

    const trendData = Object.values(trends).sort((a, b) => 
      moment(a.date).diff(moment(b.date))
    );

    res.json(trendData);
  } catch (error) {
    console.error('Get sales trends error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get best selling products
router.get('/best-selling', auth, async (req, res) => {
  try {
    const { limit = 10, period = 'month' } = req.query;
    
    let startDate, endDate;
    const now = moment();
    
    switch (period) {
      case 'day':
        startDate = now.startOf('day').toDate();
        endDate = now.endOf('day').toDate();
        break;
      case 'week':
        startDate = now.startOf('week').toDate();
        endDate = now.endOf('week').toDate();
        break;
      case 'month':
        startDate = now.startOf('month').toDate();
        endDate = now.endOf('month').toDate();
        break;
      case 'year':
        startDate = now.startOf('year').toDate();
        endDate = now.endOf('year').toDate();
        break;
      default:
        startDate = now.startOf('month').toDate();
        endDate = now.endOf('month').toDate();
    }

    const orders = await Order.find({
      orderDate: { $gte: startDate, $lte: endDate },
      status: { $ne: 'Cancelled' }
    }).populate('items.product', 'name price');

    // Calculate product sales
    const productSales = {};
    orders.forEach(order => {
      order.items.forEach(item => {
        const productId = item.product._id.toString();
        if (!productSales[productId]) {
          productSales[productId] = {
            product: item.product,
            totalQuantity: 0,
            totalRevenue: 0
          };
        }
        productSales[productId].totalQuantity += item.quantity;
        productSales[productId].totalRevenue += item.price * item.quantity;
      });
    });

    const bestSelling = Object.values(productSales)
      .sort((a, b) => b.totalQuantity - a.totalQuantity)
      .slice(0, parseInt(limit));

    res.json(bestSelling);
  } catch (error) {
    console.error('Get best selling products error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get customer analytics
router.get('/customer-analytics', auth, async (req, res) => {
  try {
    const totalCustomers = await Customer.countDocuments();
    
    const customersWithOrders = await Customer.aggregate([
      {
        $lookup: {
          from: 'orders',
          localField: '_id',
          foreignField: 'customer',
          as: 'orders'
        }
      },
      {
        $match: {
          'orders.0': { $exists: true }
        }
      },
      {
        $count: 'count'
      }
    ]);

    const activeCustomers = customersWithOrders[0]?.count || 0;

    // Top customers by revenue
    const topCustomers = await Customer.aggregate([
      {
        $lookup: {
          from: 'orders',
          localField: '_id',
          foreignField: 'customer',
          as: 'orders'
        }
      },
      {
        $match: {
          'orders.0': { $exists: true }
        }
      },
      {
        $addFields: {
          totalRevenue: {
            $sum: '$orders.totalAmount'
          },
          totalOrders: {
            $size: '$orders'
          }
        }
      },
      {
        $sort: { totalRevenue: -1 }
      },
      {
        $limit: 10
      },
      {
        $project: {
          name: 1,
          email: 1,
          totalRevenue: 1,
          totalOrders: 1
        }
      }
    ]);

    res.json({
      totalCustomers,
      activeCustomers,
      inactiveCustomers: totalCustomers - activeCustomers,
      topCustomers
    });
  } catch (error) {
    console.error('Get customer analytics error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get inventory alerts
router.get('/inventory-alerts', auth, async (req, res) => {
  try {
    const lowStockProducts = await Product.find({
      stock: { $lte: 10 }
    }).sort({ stock: 1 });

    const outOfStockProducts = await Product.find({
      stock: 0
    });

    res.json({
      lowStockProducts,
      outOfStockProducts,
      lowStockCount: lowStockProducts.length,
      outOfStockCount: outOfStockProducts.length
    });
  } catch (error) {
    console.error('Get inventory alerts error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
