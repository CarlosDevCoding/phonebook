# Phonebook App

A full-stack phonebook application built with Node.js, React, and MongoDB.

## Features
- Create, read, update, and delete contact entries
- Search contacts by name or phone number
- Responsive React frontend
- RESTful API backend with Node.js/Express

## Project Structure
```
phonebook/
├── backend/          # Node.js Express API
├── front/            # Frontend application
└── README.md
```

## Getting Started

### Backend Setup
```bash
cd backend
npm install
npm start
```

### Frontend Setup
```bash
cd front
# Open index.html in your browser or use a local server
```

## Environment Variables

Create a `.env` file in the backend directory.

### Backend .env
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/phonebook
NODE_ENV=development
```

## API Endpoints

- `GET /api/contacts` - Get all contacts
- `GET /api/contacts/:id` - Get a specific contact
- `POST /api/contacts` - Create a new contact
- `PUT /api/contacts/:id` - Update a contact
- `DELETE /api/contacts/:id` - Delete a contact
- `GET /api/health` - Health check

## Technologies Used

- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Database**: MongoDB

## License

MIT