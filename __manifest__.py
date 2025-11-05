{
    'name': 'POS Receipt Tax Indicator',
    'version': '18.0.1.0.0',
    'author': 'EmWadde',
    'category': 'Point of Sale',
    'summary': 'Mark taxed items with [T] on POS receipts',
    'description': """
        Adds a [T] indicator to order line items that have taxes
        applied on the POS receipt.
    """,
    'depends': ['point_of_sale'],
    'assets': {
        'point_of_sale._assets_pos': [
            'mod_pos_receipt/static/src/js/order_receipt.js',
            'mod_pos_receipt/static/src/xml/order_receipt.xml',
        ],
    },
    'installable': True,
    'auto_install': False,
    'license': 'LGPL-3',
}