.PHONY: install install-backend install-frontend dev-backend dev-frontend dev-docker build-prod run-prod clean

install: install-backend install-frontend

install-backend:
	cd backend && pip3 install -r requirements.txt

install-frontend:
	cd frontend && npm install

dev-backend:
	cd backend && uvicorn main:app --reload --host 0.0.0.0 --port 8000

dev-frontend:
	cd frontend && npm run dev

dev-docker:
	docker compose watch

dev-docker-down:
	docker compose down

build-prod:
	docker compose -f docker-compose.prod.yml build

run-prod:
	docker compose -f docker-compose.prod.yml up -d

prod-down:
	docker compose -f docker-compose.prod.yml down
	
rebuild-prod: build-prod run-prod

clean:
	rm -rf frontend/node_modules frontend/.next
	find . -type d -name __pycache__ -exec rm -r {} +
	find . -type f -name "*.pyc" -delete
