from fastapi.testclient import TestClient

from app.main import FRONTEND_DIST, app

client = TestClient(app)


def test_health() -> None:
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_serves_frontend_when_built() -> None:
    if not FRONTEND_DIST.is_dir():
        return  # Frontend not built yet; nothing to serve.
    response = client.get("/")
    assert response.status_code == 200
    assert "<div id=\"root\"></div>" in response.text
