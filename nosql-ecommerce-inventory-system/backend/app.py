from flask import Flask, render_template, request, jsonify
from pymongo import MongoClient
from bson.objectid import ObjectId

app = Flask(__name__)

client = MongoClient("YOUR_MONGODB_URI")
db = client.ecommerce      
products_col = db.products
orders_col = db.orders     

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/api/products', methods=['GET'])
def get_products():
    products = list(products_col.find())
    for p in products:
        p['_id'] = str(p['_id'])
    return jsonify(products)

@app.route('/api/products/add', methods=['POST'])
def add_product():
    data = request.get_json()
    products_col.insert_one(data)
    return jsonify({"message": "Product added successfully"})

@app.route('/api/products/update/<id>', methods=['PUT'])
def update_product(id):
    data = request.get_json()
    products_col.update_one({"_id": ObjectId(id)}, {"$set": data})
    return jsonify({"message": "Product updated successfully"})

@app.route('/api/products/delete/<id>', methods=['DELETE'])
def delete_product(id):
    products_col.delete_one({"_id": ObjectId(id)})
    return jsonify({"message": "Product deleted successfully"})

@app.route('/api/orders', methods=['GET'])
def get_orders():
    orders = list(orders_col.find())
    for o in orders:
        o['_id'] = str(o['_id'])
    return jsonify(orders)

@app.route('/api/orders/add', methods=['POST'])
def add_order():
    data = request.get_json()
    product = products_col.find_one({"_id": ObjectId(data['productId'])})
    if not product:
        return jsonify({"message": "Invalid product ID"}), 400
    
    new_stock = product['stock'] - int(data['quantity'])
    if new_stock < 0:
        return jsonify({"message": "Not enough stock"}), 400
    products_col.update_one({"_id": ObjectId(data['productId'])}, {"$set": {"stock": new_stock}})

    data['productName'] = product['name']
    orders_col.insert_one(data)
    return jsonify({"message": "Order placed successfully"})

if __name__ == '__main__':
    app.run(debug=True)
