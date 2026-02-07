import React, { useState } from 'react'
import { Card, Text, Button, Stack, Container, Heading } from '@sanity/ui'
import { useClient } from 'sanity'

const MarketplaceExport = () => {
    const client = useClient({ apiVersion: '2023-05-03' })
    const [loading, setLoading] = useState(false)

    const handleDownload = async () => {
        setLoading(true)
        try {
            // 1. Fetch Products
            const query = `*[_type == "product"]{
        name,
        "slug": slug.current,
        price,
        description,
        "imageUrl": image.asset->url,
        "variants": variants[]
      }`
            const products = await client.fetch(query)

            // 2. Convert to CSV
            const headers = ['SKU', 'Title', 'Price', 'Description', 'Image URL', 'Variant Size']
            const rows = products.map(product => {
                const size = product.variants && product.variants.length > 0 ? product.variants[0].size : 'Standard'
                const sku = product.slug // Using slug as SKU for now

                // Escape quotes for CSV
                const safeDescription = product.description ? `"${product.description.replace(/"/g, '""')}"` : ''

                return [
                    sku,
                    product.name,
                    product.price,
                    safeDescription,
                    product.imageUrl || '',
                    size
                ].join(',')
            })

            const csvContent = [headers.join(','), ...rows].join('\n')

            // 3. Trigger Download
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
            const url = URL.createObjectURL(blob)
            const link = document.createElement('a')
            link.href = url
            link.setAttribute('download', `lessence_inventory_${new Date().toISOString().split('T')[0]}.csv`)
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)

        } catch (error) {
            console.error('Export failed:', error)
            alert('Export failed. Check console for details.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Container width={2} padding={4}>
            <Card padding={4} radius={2} shadow={1} tone="primary">
                <Stack space={4}>
                    <Heading as="h2" size={3}>Marketplace Export</Heading>
                    <Text>Download your entire catalog in a CSV format compatible with Amazon/Flipkart bulk upload templates.</Text>

                    <Button
                        fontSize={[2, 3]}
                        padding={[3, 4]}
                        text={loading ? 'Processing...' : 'Download Inventory CSV'}
                        tone="positive"
                        onClick={handleDownload}
                        disabled={loading}
                    />
                </Stack>
            </Card>
        </Container>
    )
}

export default MarketplaceExport
