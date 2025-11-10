



async function throwDice(url, holds){
    const response = await fetch(url,{
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({holds})
    });
    if (response.status !== 201)
        throw new Error(response.status);
    return await response.json();
}