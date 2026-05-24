export default {
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Product Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'price',
      title: 'Price (₦)',
      type: 'number',
      validation: (Rule: any) => Rule.required().min(1000),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'image',
      title: 'Main Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Earrings', value: 'earrings'},
          {title: 'Watches', value: 'watches'},
          {title: 'Bracelets', value: 'bracelets'},
          {title: 'Necklaces', value: 'necklaces'},
          {title: 'Rings', value: 'rings'},
        ],
      },
    },
    {
      name: 'inStock',
      title: 'In Stock',
      type: 'boolean',
      description:
        'Toggle this ON to allow customers to purchase. If OFF, product shows as "Out of Stock"',
      initialValue: true,
    },
  ],
}
