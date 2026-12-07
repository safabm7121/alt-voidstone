import { Router } from 'express';
import Product from '../models/Product.js';
import { authenticateToken, authorizeAdmin } from '../middleware/auth.js';
import { productSchema } from '../validators/product.js';

const router = Router();

// Outfit reels — must be before /:id
router.get('/outfit-reels', async (req, res) => {
  try {
    const products = await Product.find({
      is_active: true,
      cutoutImage: { $exists: true, $ne: '' }
    });

    const grouped = { tops: [], bottoms: [], shoes: [] };
    const rowMap = {
      'Men Shirts': 'tops', 'Women Shirts': 'tops',
      'Men T-Shirts': 'tops', 'Women T-Shirts': 'tops',
      'Men Jackets': 'tops', 'Women Jackets': 'tops',
      'Men Coats': 'tops', 'Women Coats': 'tops',
      'Men Pants': 'bottoms', 'Women Pants': 'bottoms',
      'Men Jeans': 'bottoms', 'Women Jeans': 'bottoms',
      'Women Skirts': 'bottoms', 'Women Dresses': 'bottoms',
      'Men Shoes': 'shoes', 'Women Shoes': 'shoes',
    };

    for (const p of products) {
      const row = rowMap[p.category];
      if (!row) continue;
      grouped[row].push({
        id: p._id.toString(),
        name: p.name,
        price: p.price,
        image: p.cutoutImage,
        fit: p.category.startsWith('Men') ? 'men' : 'women',
        href: `/products/${p._id}`
      });
    }
    res.json(grouped);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  const products = await Product.find({ is_active: true }).sort({ createdAt: -1 });
  res.json({ products });
});

router.get('/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json({ product });
});

router.post('/', authenticateToken, authorizeAdmin, async (req, res) => {
  const { error } = productSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  const product = await Product.create({ ...req.body, created_by: req.user.userId });
  res.status(201).json({ product });
});

router.put('/:id', authenticateToken, authorizeAdmin, async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json({ product });
});

router.delete('/:id', authenticateToken, authorizeAdmin, async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, { is_active: false }, { new: true });
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json({ message: 'Product deleted' });
});

export default router;