
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");

const BASE_URL = "http://localhost:5000/api/auth";

// Unique dummy account for each test run
const testUser = {
    name: "MoodyMirchi Test User",
    email: `test-${randomUUID()}@example.com`,
    password: "TestMirchi@123"
};

// Reusable API request function
const request = async (
    endpoint,
    method = "GET",
    body = null,
    cookie = null
) => {

    const headers = {
        "Content-Type": "application/json"
    };

    if (cookie) {
        headers.Cookie = cookie;
    }

    const response = await fetch(
        `${BASE_URL}${endpoint}`,
        {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined
        }
    );

    const data = await response.json();

    return {
        status: response.status,
        data,
        cookie: response.headers.get("set-cookie")
    };
};

// Authentication integration tests
test("MoodyMirchi Authentication APIs", async (t) => {

    let userId;
    let authCookie;

    // TEST 1: Successful registration
    await t.test("Register a new user", async () => {

        const result = await request(
            "/register",
            "POST",
            testUser
        );

        assert.equal(result.status, 201);
        assert.equal(result.data.success, true);
        assert.equal(result.data.user.email, testUser.email);
        assert.equal(result.data.user.role, "user");
        assert.equal(result.data.user.isOnboarded, false);

        assert.ok(result.data.user._id);

        userId = result.data.user._id;
    });

    // TEST 2: Duplicate registration
    await t.test("Reject duplicate email", async () => {

        const result = await request(
            "/register",
            "POST",
            testUser
        );

        assert.equal(result.status, 409);
        assert.equal(result.data.success, false);
    });

    // TEST 3: Invalid email
    await t.test("Reject invalid email", async () => {

        const result = await request(
            "/register",
            "POST",
            {
                ...testUser,
                email: "invalid-email"
            }
        );

        assert.equal(result.status, 400);
    });

    // TEST 4: Short password
    await t.test("Reject short password", async () => {

        const result = await request(
            "/register",
            "POST",
            {
                ...testUser,
                password: "123"
            }
        );

        assert.equal(result.status, 400);
    });

    // TEST 5: Missing fields
    await t.test("Reject missing fields", async () => {

        const result = await request(
            "/register",
            "POST",
            {
                email: testUser.email
            }
        );

        assert.equal(result.status, 400);
    });

    // TEST 6: Successful login
    await t.test("Login with valid credentials", async () => {

        const result = await request(
            "/login",
            "POST",
            {
                email: testUser.email,
                password: testUser.password
            }
        );

        assert.equal(result.status, 200);
        assert.equal(result.data.success, true);
        assert.equal(result.data.user._id, userId);

        assert.ok(result.cookie);

        authCookie = result.cookie.split(";")[0];
    });

    // TEST 7: Incorrect password
    await t.test("Reject incorrect password", async () => {

        const result = await request(
            "/login",
            "POST",
            {
                email: testUser.email,
                password: "WrongPassword"
            }
        );

        assert.equal(result.status, 401);
    });

    // TEST 8: Unregistered email
    await t.test("Reject unregistered email", async () => {

        const result = await request(
            "/login",
            "POST",
            {
                email: `unknown-${randomUUID()}@example.com`,
                password: testUser.password
            }
        );

        assert.equal(result.status, 401);
    });

    // TEST 9: Missing login credentials
    await t.test("Reject missing login credentials", async () => {

        const result = await request(
            "/login",
            "POST",
            {
                email: testUser.email
            }
        );

        assert.equal(result.status, 400);
    });

    // TEST 10: Protected route without cookie
    await t.test("Reject unauthenticated request", async () => {

        const result = await request("/me");

        assert.equal(result.status, 401);
    });

    // TEST 11: Protected route with valid cookie
    await t.test("Allow authenticated request", async () => {

        assert.ok(authCookie);

        const result = await request(
            "/me",
            "GET",
            null,
            authCookie
        );

        assert.equal(result.status, 200);
        assert.equal(result.data.user._id, userId);
        assert.equal(result.data.user.email, testUser.email);
    });

    // TEST 12: Invalid authentication token
    await t.test("Reject invalid JWT", async () => {

        const result = await request(
            "/me",
            "GET",
            null,
            "token=invalid-jwt-token"
        );

        assert.equal(result.status, 401);
    });

    // TEST 13: Password exposure
    await t.test("Do not expose password hash", async () => {

        assert.ok(authCookie);

        const result = await request(
            "/me",
            "GET",
            null,
            authCookie
        );

        assert.equal(result.status, 200);
        assert.equal(
            Object.hasOwn(result.data.user, "password"),
            false
        );
    });

    // TEST 14: Cookie security
    await t.test("Use HTTP-only authentication cookie", async () => {

        const result = await request(
            "/login",
            "POST",
            {
                email: testUser.email,
                password: testUser.password
            }
        );

        assert.equal(result.status, 200);
        assert.ok(result.cookie);
        assert.match(result.cookie, /HttpOnly/i);
        assert.match(result.cookie, /SameSite=Lax/i);
    });
});
