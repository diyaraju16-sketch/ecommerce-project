from django.core.management.base import BaseCommand
from products.models import Product, Category


class Command(BaseCommand):
    help = 'Seed the database with sample categories and products (no images attached).'

    def handle(self, *args, **options):
        electronics, _ = Category.objects.get_or_create(name='Electronics')
        fashion, _ = Category.objects.get_or_create(name='Fashion')

        sample = [
            ('Wireless Headphones', 'Noise-cancelling over-ear headphones.', 59.99, 25, electronics),
            ('Smart Watch', 'Fitness tracking smart watch with heart-rate monitor.', 89.99, 15, electronics),
            ('Cotton T-Shirt', 'Breathable 100% cotton crew-neck t-shirt.', 14.99, 100, fashion),
            ('Running Shoes', 'Lightweight running shoes with cushioned sole.', 45.50, 40, fashion),
        ]
        for name, desc, price, stock, cat in sample:
            Product.objects.get_or_create(
                name=name,
                defaults={'description': desc, 'price': price, 'stock': stock, 'category': cat},
            )
        self.stdout.write(self.style.SUCCESS('Seeded categories and sample products.'))
