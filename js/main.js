let inp = document.querySelector(".container .get-repos input"),
btn = document.querySelector(".container .get-repos button"),
reposData = document.querySelector(".show-data");

btn.onclick = function() {
    getRepos();
};

function getRepos(){
    let userName = inp.value;
    if(userName !== ""){
        let data = fetch(`https://api.github.com/users/${userName}/repos`)
        .then(response => response.json())
        .then(repos => {
            reposData.innerHTML = "";
            repos.forEach(repo => {
                let mainDiv = document.createElement("div");
                mainDiv.className = "repo row text-center";

                let repoName = document.createElement("p");
                repoName.className = "repo-name col-lg-4 col-sm-12";

                let stars = document.createElement("p");
                stars.className = "repo-stars col-lg-4 col-sm-12";

                let iconStars = document.createElement("i");
                iconStars.className = "fa-solid fa-star";

                let projectLink = document.createElement("a");
                projectLink.className = "btn col-lg-4 col-sm-12";

                let txtrepoName = document.createTextNode(repo.name);
                let starsCount = document.createTextNode(`${repo.stargazers_count} `);
                let txtLink = document.createTextNode("Visit");

                repoName.appendChild(txtrepoName);
                stars.appendChild(starsCount);
                stars.appendChild(iconStars);
                projectLink.appendChild(txtLink);

                projectLink.href = `https://github.com/${userName}/${repo.name}`;
                projectLink.target = "_blank";

                mainDiv.appendChild(repoName);
                mainDiv.appendChild(stars);
                mainDiv.appendChild(projectLink);

                reposData.appendChild(mainDiv);
            });
            if(reposData.children.length === 0) 
                reposData.innerHTML = "<span>No Data To Show</span>";
        })
        .catch(el => reposData.innerHTML = `<span class="error">Username Not Found<span>`);       
    } else {
        reposData.innerHTML = `<span class="error">Please Enter Username<span>`;
    }
}