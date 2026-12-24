from django.core.cache import cache
from rest_framework.test import APITestCase


class PhaseOneTests(APITestCase):
    def setUp(self):
        cache.clear()
        user = {"username": "tester", "email": "t@x.com", "password": "Str0ng-pass-99"}
        self.assertEqual(self.client.post("/api/register/", user).status_code, 201)
        token = self.client.post("/api/token/", user).data["access"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {token}")

    def post(self, url, **data):
        return self.client.post(url, data, format="json")

    def test_workout_notes_and_validation(self):
        good = dict(date="2020-01-01", workout_type="Run", duration=30, calories_burned=200)
        self.assertEqual(self.post("/api/workouts/", notes="ok", **good).data["notes"], "ok")
        for bad in ({"duration": -1}, {"calories_burned": -1}, {"date": "2999-01-01"}):
            self.assertEqual(self.post("/api/workouts/", **{**good, **bad}).status_code, 400)

    def test_activity_date_and_bmi(self):
        r = self.post("/api/activities/", steps=100, calories_burned=5, date="2020-01-01")
        self.assertEqual(r.data["date"], "2020-01-01")
        r = self.post("/api/health/", weight=70, height=175, date="2020-01-01")
        self.assertEqual(r.data["bmi"], 22.86)

    def test_goal_validation_and_weak_password(self):
        r = self.post("/api/goals/", goal_type="steps", target_value=0,
                      start_date="2020-02-01", end_date="2020-01-01")
        self.assertEqual(r.status_code, 400)
        r = self.post("/api/register/", username="b", email="b@x.com", password="12345678")
        self.assertEqual(r.status_code, 400)

    def test_summaries_and_bad_token(self):
        for url in ("workouts/summary/", "workouts/progress/", "activities/summary/",
                    "activities/progress/", "health/trends/", "goals/"):
            self.assertEqual(self.client.get("/api/" + url).status_code, 200)
        self.client.credentials(HTTP_AUTHORIZATION="Bearer bad")
        self.assertEqual(self.client.get("/api/workouts/").status_code, 401)


class DeleteTests(APITestCase):
    def test_delete_and_isolation(self):
        for n in ("a", "b"):
            self.client.post("/api/register/", {"username": n, "email": f"{n}@x.com", "password": "Str0ng-pass-99"})
        tok = lambda n: self.client.post("/api/token/", {"username": n, "password": "Str0ng-pass-99"}).data["access"]
        self.client.credentials(HTTP_AUTHORIZATION="Bearer " + tok("a"))
        data = {"date": "2020-01-01", "steps": 10, "calories_burned": 1}
        pk = self.client.post("/api/activities/", data, format="json").data["id"]
        self.client.credentials(HTTP_AUTHORIZATION="Bearer " + tok("b"))
        self.assertEqual(self.client.delete(f"/api/activities/{pk}/").status_code, 404)
        self.client.credentials(HTTP_AUTHORIZATION="Bearer " + tok("a"))
        self.assertEqual(self.client.delete(f"/api/activities/{pk}/").status_code, 204)
