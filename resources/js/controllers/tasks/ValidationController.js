export async function validateEntity(entity, data) {
    const res = await fetch(`/validate/${entity}`, {
        method: "POST",
        body: data,
        headers: {
            "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]')
                .content,
        },
    });

    if (!res.ok) {
        const err = await res.json();
        throw err;
    }

    return res.json();
}
