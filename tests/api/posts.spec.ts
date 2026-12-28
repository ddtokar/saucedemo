import { test, expect } from '@playwright/test';

test('should return a post by id', async ({ request }) => {
    const response = await request.get('/posts/1');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const post: unknown = await response.json();
    expect(post).toMatchObject({
        id: 1,
        userId: 1,
        title: expect.stringMatching(/\S/),
        body: expect.stringMatching(/\S/),
    });
});
