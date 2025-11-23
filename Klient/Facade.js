export class AppFacade {
    constructor(url = "") {
        this.url = url;
    }

    async getState() {
        const response = await fetch(this.url + "/api/state");
        if (!response.ok) throw new Error("Serverfejl " + response.status);
        return await response.json();
    }

    async getHolds(){
        const data = await this.getState();
        return data.holds;
    }

    async getThrowcount() {
        const data = await this.getState();   // <- parse JSON
        return data.throwCount;
    }

    async getResult() {
        const data = await this.getState();   // <- parse JSON
        return data.results;
    }

    async getSum() {
        const data = await this.getState();   // <- parse JSON
        return data.sum;
    }

    async getTotal() {
        const data = await this.getState();   // <- parse JSON
        return data.total;
    }

    async throwDice() {
        const response = await fetch(this.url + "/game", {
            method: "POST"
        });
        if (!response.ok) throw new Error("Serverfejl " + response.status);
        const data = await response.json();
        return data.values;
    }

    async opdHolds(i) {
        const response = await fetch(this.url + "/api/holds", {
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

    async resetRound() {
        const response = await fetch(this.url + "/api/reset-round", { method: "POST" });
        if (!response.ok) throw new Error("Serverfejl " + response.status);
        return await response.json();
    }
}


