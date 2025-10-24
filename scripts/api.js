export class Github {
    constructor(){
        this.client_id = "Ov23liiHH7lbjkXMkFVv";
        this.client_secret = "87c41a5f9a41471b0072aeffefc7c073f928ad45";
        this.per_page = 10;
    }
   async fetchUserData(username) {
      const profileRes = await fetch(
            `https://api.github.com/users/${username}?client_id=${this.client_id}&client_secret=${this.client_secret}`
        );
        const repoRes = await fetch(
          `https://api.github.com/users/${username}/repos?cliend_id=${this.client_id}&client_secret=${this.client_secret}&per_page=${this.per_page}&sort=${this.sort}`
        )
       

        const data = await profileRes.json();
        const repos = await repoRes.json();
        

        return { data, repos };
       
    }
}