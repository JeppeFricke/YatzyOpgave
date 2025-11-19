export class AppFacade {
    constructor(url = "") {
        this.url = url;
    }

    async getHolds(){
        const response = await fetch(this.url + "/api/state",{
            method: "GET",
        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);

        const data = await response.json();   // <- parse JSON
        return data.holds;
    }
    async setHolds(i) {
        const response = await fetch(this.url + "/api/result", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({indexx: i})
        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);
        return await response.json();
    }

    //TODO fiks hold
    async getThrowDice() {
        const response = await fetch(this.url + "/api/state", {
            method: "GET",
        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);
        const data = await response.json();
        return data.values;
    }


    async getThrowcount() {
        const response = await fetch(this.url + "/api/state", {
            method: "GET",

        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);

        const data = await response.json();   // <- parse JSON
        return data.throwCount;
    }

    async getResult() {
        const response = await fetch(this.url + "/api/state", {
            method: "GET",

        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);

        const data = await response.json();   // <- parse JSON
        return data.results;
    }

    async getSum() {
        const response = await fetch(this.url + "/api/state", {
            method: "GET",

        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);

        const data = await response.json();   // <- parse JSON
        return data.sum;
    }

    async getTotal() {
        const response = await fetch(this.url + "/api/state", {
            method: "GET",

        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);

        const data = await response.json();   // <- parse JSON
        return data.total;
    }


    async opdPlayerResult(i) {
        const response = await fetch(this.url + "/api/result", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({index: i})
        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);
        return await response.json();
    }

    async resetThrowCount() {
        const response = await fetch(this.url + "/api/reset-throw", {method: "POST"});
        if (!response.ok) throw new Error("Serverfejl" + response.status);
        return await response.json();
    }

}


