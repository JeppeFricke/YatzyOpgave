
export class AppFacade{
    constructor(url = "") {
        this.url = url;
    }

    async throwDice(holds){
        const response = await fetch(this.url + "/game",{
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({holds})
        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);
        return await response.json();
    }

    async getThrowcount(){
        const response = await fetch(this.url + "/api/state",{
            method: "GET",

        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);

        const data = await response.json();   // <- parse JSON
        return data.throwCount;
    }

    async getResult(){
        const response = await fetch(this.url + "/api/state",{
            method: "GET",

        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);

        const data = await response.json();   // <- parse JSON
        return data.results;
    }

    async getSum(){
        const response = await fetch(this.url + "/api/state",{
            method: "GET",

        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);

        const data = await response.json();   // <- parse JSON
        return data.sum;
    }

    async getTotal(){
        const response = await fetch(this.url + "/api/state",{
            method: "GET",

        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);

        const data = await response.json();   // <- parse JSON
        return data.total;
    }

    async getValue(){
        const response = await fetch(this.url + "/api/state",{
            method: "GET",

        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);

        const data = await response.json();   // <- parse JSON
        return data.value;
    }

    async opdPlayerResult(i){
        const response = await fetch(this.url + "/game",{
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({index: i})
        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);
    }

    async resetThrowCount(){
        const response = await fetch(this.url + "/game",{
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({})
        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);
    }

}


