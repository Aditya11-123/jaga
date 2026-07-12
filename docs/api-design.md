Authentication
-------------------

POST    /api/auth/register
POST    /api/auth/login
POST    /api/auth/logout
POST    /api/auth/forgot-password
POST    /api/auth/reset-password

GET     /api/auth/me

PUT     /api/auth/profile


User profile
--------------

GET     /api/users/profile

PUT     /api/users/profile

PUT     /api/users/photo


Addresses
------------

GET     /api/addresses

POST    /api/addresses

PUT     /api/addresses/:id

DELETE  /api/addresses/:id

PATCH   /api/addresses/default/:id


Categories
-----------
GET     /api/categories

GET     /api/categories/:id


Brands
--------
GET     /api/brands

GET     /api/brands/:id


Products
----------
GET     /api/products

GET     /api/products/:id

GET     /api/products/category/:categoryId

GET     /api/products/search

GET     /api/products/trending

GET     /api/products/offers


recipes
---------
GET     /api/recipes

GET     /api/recipes/:id

GET     /api/recipes/search

GET     /api/recipes/category/:category

GET     /api/recipes/trending


Reciepe intelligence
-------------------------
POST    /api/recipes/check-ingredients

POST    /api/recipes/alternatives


Cart
-------
GET     /api/cart

POST    /api/cart

PUT     /api/cart/:id

DELETE  /api/cart/:id

DELETE  /api/cart


Wishlist
-----------
GET     /api/wishlist

POST    /api/wishlist

DELETE  /api/wishlist/:id


Checkout
------------
POST    /api/checkout



Orders
----------
GET     /api/orders

GET     /api/orders/:id

POST    /api/orders

PATCH   /api/orders/:id/cancel

POST    /api/orders/:id/reorder


Payments
----------
POST    /api/payments/create

POST    /api/payments/verify


Reviews
------------
GET     /api/reviews/:productId

POST    /api/reviews

PUT     /api/reviews/:id

DELETE  /api/reviews/:id


Feedback
-----------
POST    /api/feedback


Notifications
-----------------
GET     /api/notifications

PATCH   /api/notifications/read/:id



Ai
-------

GET     /api/notifications

PATCH   /api/notifications/read/:id


Admin
--------
GET     /api/admin/dashboard

GET     /api/admin/users

GET     /api/admin/orders

GET     /api/admin/products

POST    /api/admin/products

PUT     /api/admin/products/:id

DELETE  /api/admin/products/:id