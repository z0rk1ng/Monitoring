import uuid
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

# --- Функциональные тесты ---
def test_health_check():
    response = client.get("/api/software")
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_create_software():
    payload = {"software_name": "TestApp", "url": "http://test.com", "ip": "192.168.1.1", "port": [80, 443]}
    response = client.post("/api/software", json=payload)
    assert response.status_code == 201
    assert response.json()["software_name"] == "TestApp"

def test_update_software():
    create = client.post("/api/software", json={"software_name": "UpdateMe", "url": "http://old.com", "ip": "10.0.0.1", "port": [8080]})
    item_id = create.json()["id"]
    update = client.put(f"/api/software/{item_id}", json={"software_name": "Updated", "url": "http://new.com", "ip": "10.0.0.2", "port": [9090]})
    assert update.status_code == 200
    assert update.json()["software_name"] == "Updated"

def test_delete_software():
    create = client.post("/api/software", json={"software_name": "DeleteMe", "url": "http://delete.com", "ip": "10.0.0.3", "port": [3000]})
    item_id = create.json()["id"]
    assert client.delete(f"/api/software/{item_id}").status_code == 204

# --- Тесты безопасности ---
def test_validation_error():
    response = client.post("/api/software", json={"software_name": "Incomplete"})
    assert response.status_code == 422

def test_cors_headers():
    response = client.options("/api/software", headers={"Origin": "http://localhost:5173", "Access-Control-Request-Method": "POST"})
    assert response.status_code == 200
    assert "access-control-allow-origin" in response.headers