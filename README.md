# E-Commerce Application (Full Stack Intern Task)

A minimal, clean e-commerce app:

- **Backend:** Django + Django REST Framework (JWT auth, product APIs, real file-upload images)
- **Frontend:** Next.js (Pages Router) + Tailwind CSS + JavaScript
- **Admin:** A custom-built Next.js admin panel (not the default Django admin UI) for managing
  products — add/edit/delete, with a drag-and-drop **image file uploader** (multipart upload,
  not a pasted image URL).

```
ecommerce-project/
├── backend/            # Django REST API
│   ├── ecommerce_project/   # settings, root urls
│   ├── accounts/            # register/login/JWT
│   ├── products/             # products, categories, image uploads
│   └── requirements.txt
└── frontend/            # Next.js app
    ├── pages/
    │   ├── login.js
    │   ├── products/index.js       (listing)
    │   ├── products/[id].js         (details)
    │   └── admin/index.js           (custom admin panel)
    ├── components/
    ├── context/AuthContext.js
    └── lib/api.js
```

## 1. Backend setup (Django)

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt

python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser   # make this user `is_staff` so it can log into the admin panel
python manage.py seed_products     # optional: adds sample categories/products (no images)

python manage.py runserver
```

The API runs at `http://localhost:8000/`.

### Key endpoints

| Method | Endpoint                       | Auth       | Purpose                         |
|--------|----------------------------------|------------|----------------------------------|
| POST   | `/api/auth/register/`           | Public     | Create account, returns JWT     |
| POST   | `/api/auth/login/`              | Public     | Login, returns JWT               |
| POST   | `/api/auth/refresh/`            | Public     | Refresh access token             |
| GET    | `/api/auth/me/`                 | Auth'd     | Current user info                |
| GET    | `/api/products/`                | Public     | List products (search + filter) |
| POST   | `/api/products/`                | Admin only | Create product (multipart/image)|
| GET    | `/api/products/<id>/`           | Public     | Product detail                   |
| PATCH/DELETE | `/api/products/<id>/`     | Admin only | Update / delete product          |
| GET    | `/api/products/categories/`     | Public     | List categories                  |

Only users with `is_staff=True` can create/edit/delete products — this is what gates access to
the Next.js admin panel. Make your test user staff via:

```bash
python manage.py shell -c "from django.contrib.auth import get_user_model; u=get_user_model().objects.get(username='YOUR_USERNAME'); u.is_staff=True; u.save()"
```

(The regular built-in Django admin at `/admin/` still works too, if you ever want to fall back to it
— but day-to-day product management is meant to happen through the Next.js `/admin` page.)

## 2. Frontend setup (Next.js)

```bash
cd frontend
npm install
cp .env.local.example .env.local   # points the frontend at http://localhost:8000/api
npm run dev
```

Visit `http://localhost:3000`:

- `/login` — login or register
- `/products` — public product listing with search
- `/products/[id]` — product details
- `/admin` — staff-only product management (add/edit/delete + image upload)

## 3. Pushing to GitHub

```bash
cd ecommerce-project
git init
git add .
git commit -m "Full stack e-commerce app: Django REST API + Next.js frontend"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

(`.gitignore` files are already set up in both `backend/` and `frontend/` so `node_modules/`,
`venv/`, `db.sqlite3`, and uploaded `media/` files won't be committed.)

## Notes on design choices

- **JWT auth** (via `djangorestframework-simplejwt`) rather than session auth, so the Next.js
  frontend can call the API from a separate origin cleanly.
- **Images are real uploaded files**, stored under `backend/media/products/` and served via
  Django's `MEDIA_URL`/`MEDIA_ROOT` — the `Product.image` field is an `ImageField`, not a
  `URLField`, and the Next.js admin form sends `multipart/form-data`, not a pasted link.
- **The Next.js `/admin` page** intentionally mirrors what Django admin gives you out of the box
  (list, create, edit, delete) but as fully custom, Tailwind-styled screens that match the rest of
  the storefront, rather than the default Django admin theme.
