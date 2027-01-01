git clone https://github.com/Kuncode2/petadobation-website
cd petadobation-website

# client
cd cliennt
npm i
npm start

# server
cd server
npm i
cp .env.example .env
# fill in .env with your own values, and never commit it
nodemon start
