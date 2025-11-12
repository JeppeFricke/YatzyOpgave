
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

    async getState(){
        const response = await fetch(this.url + "/api/state",{
        });
        if (!response.ok)
            throw new Error("Serverfejl" + response.status);

    }

}


