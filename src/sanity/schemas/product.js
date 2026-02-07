const product = {
    name: 'product',
    title: 'Product',
    type: 'document',
    fields: [
        {
            name: 'name',
            title: 'Name',
            type: 'string',
            validation: (Rule) => Rule.required(),
        },
        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'name',
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
        },
        {
            name: 'tagline',
            title: 'Tagline / Identity',
            type: 'string',
            description: 'e.g., Midnight Velvet, Solar Santal',
        },
        {
            name: 'story',
            title: 'Story',
            type: 'text',
            rows: 3,
        },
        {
            name: 'price',
            title: 'Price',
            type: 'number',
        },
        {
            name: 'image',
            title: 'Main Image',
            type: 'image',
            options: {
                hotspot: true,
            },
            validation: (Rule) => Rule.required(),
        },
        {
            name: 'notes',
            title: 'Scent Notes',
            type: 'string',
            description: 'e.g., Oud • Rose • Amber',
        },
        {
            name: 'scarcity_text',
            title: 'Scarcity / Mood Text',
            type: 'string',
            description: 'e.g., Wear when you want to disappear in plain sight.',
        },
        {
            name: 'stock',
            title: 'Stock',
            type: 'number',
            validation: (Rule) => Rule.min(0),
        },
        // --- LUXURY UPGRADES ---
        {
            name: 'variants',
            title: 'Product Variants (Sizes)',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'size', title: 'Size', type: 'string', initialValue: '100ml' },
                        { name: 'price', title: 'Price', type: 'number' },
                        { name: 'sku', title: 'SKU', type: 'string' },
                        { name: 'stock', title: 'Stock', type: 'number' }
                    ]
                }
            ]
        },
        {
            name: 'top_notes',
            title: 'Top Notes',
            type: 'array',
            of: [{ type: 'string' }],
            options: { layout: 'tags' }
        },
        {
            name: 'heart_notes',
            title: 'Heart Notes',
            type: 'array',
            of: [{ type: 'string' }],
            options: { layout: 'tags' }
        },
        {
            name: 'base_notes',
            title: 'Base Notes',
            type: 'array',
            of: [{ type: 'string' }],
            options: { layout: 'tags' }
        }
    ],
}

export default product;
