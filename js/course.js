


const hiddedSidebarToggleBtn = document.getElementById("hiddedSidebarToggleBtn");
const sidebarToggleBtn = document.getElementById("sidebarToggleBtn");

const sibebarBody = document.getElementById("sibebarBody");
const sidebarHoverToggle = document.getElementById("sidebarHoverToggle");

const footerProfileBtn = document.getElementById("footerProfileBtn");
const profileOptions = document.getElementById("profileOptions");

const selectCourseBtn = document.getElementById("selectCourseBtn");
const selectCourse = document.getElementById("selectCourse");
const selectCourseText = document.getElementById('selectCourseText')
const courseModuleList = document.getElementById('courseModuleList')

const subtopicsContainer = document.getElementById('subtopicsContainer')

const actualContentId =     document.getElementById('actualContentId');

var isTopicOpen = false;
var isSubtopicsContainerOpen = false;

var isSidebarHided = false;
const OPEN_CLASS = 'open-topics';
const ACTIVE_CLASS = 'active';

var selectedCourse = {};

const API_BASE_URL = 'http://localhost:8081';
const apiClient = new ApiService(API_BASE_URL);

var pageNumber = 0;
var pageSize = 10;
var sortField = 'name';

var topicsDictionary = {}

var defaultCourse = {};

const cmItems = document.querySelectorAll('.cm-item');

// const selectCourseText = document.getElementById('selectCourseText')

// Optionally set a token after user login
apiClient.setAuthToken(getDecryptedToken('eat'));

const selectCourseItems = document.querySelectorAll('.selectOther .selectCourseItems');


const modules = document.querySelectorAll('.syllabus-course-module');

modules.forEach(mod => {
    mod.querySelector('.scm-item-header').addEventListener('click', () => {
        mod.classList.toggle('openTopics');
        const items = mod.querySelector('.scm-items');

        if (mod.classList.contains('openTopics')) {
            items.style.maxHeight = items.scrollHeight + "px";
        } else {
            items.style.maxHeight = "0";
        }
    });
});


function addModuleBtnListner(){
    const mtItems = document.querySelectorAll('.mt-item')

    mtItems.forEach((e)=>{

        var selected = e.parentElement.getAttribute('module-name');
        e.addEventListener('click', ()=>{
            
            mtItems.forEach((f)=>{
                f.classList.remove('active')
            } )
            e.classList.toggle(ACTIVE_CLASS);
            // console.log(e)
            setModule(selected);
            setTopics(e.getAttribute('topics-name'));

            loadSubtopics(e.getAttribute('data-item'))
            
            openSubtopics();
        })


    })
}

selectCourseBtn.addEventListener('click', ()=>{
    selectCourse.classList.toggle('show')
    
});

async function loadTopics(moduleId) {

    const moduleDiv = document.getElementById("mod-" + moduleId);
    
    
    if(topicsDictionary[moduleId]==null && !topicsDictionary[moduleId]){
        moduleDiv.innerHTML = "";
        const topics = await  apiClient.get(`/api/topics/module/${moduleId}`);
        topicsDictionary[moduleId] = true;
        
        topics.forEach(e=>{
            moduleDiv.prepend(createTopicItem(moduleId, e.topicId, e.name));
        })

    } 

    addModuleBtnListner()

}

async function loadModules(courseId){

    const modules =  await apiClient.get(`/api/modules/course/${courseId}`);

    courseModuleList.innerHTML = "";
    modules.forEach((module) => {
        courseModuleList.prepend(createModuleItem(module));
    });

    const moduleItems = document.querySelectorAll('.module-item .module-item-wrappar')

    moduleItems.forEach((e) => {
        e.addEventListener('click', () => {
            loadTopics(e.id);
            const moduleDiv = document.getElementById("mod-" + e.id).parentElement;
            moduleDiv.classList.toggle('open-topics');
            
        })
    })

}

function hideSelectCourse(){
    selectCourse.classList.remove('show')
}

hiddedSidebarToggleBtn.addEventListener('click', ()=>{
    sibebarBody.classList.add("placed")
        sibebarBody.classList.remove("hided")

});

sidebarToggleBtn.addEventListener('click', ()=>{
    if(!isSidebarHided) {
        sibebarBody.classList.add("hided")
        sibebarBody.classList.remove("placed")
        // isSidebarHided = true;
    } else {
        sibebarBody.classList.remove("hided")
        sibebarBody.classList.add("placed")

    }
});

// sidebarHoverToggle.addEventListener('mouseover',()=>{
//     sibebarBody.classList.remove("hided")
// })
// sidebarHoverToggle.addEventListener('mouseout',()=>{

//     sibebarBody.classList.add("hided")
// })

function sidebarToggle(){
    const sibebarBody = document.getElementById("sibebarBody");
    sibebarBody.classList.toggle("placed");
}

function c(d){
    console.log(d)
}

async function loadSubtopics(topicId){
    console.log(topicId)

    const subtopics = await apiClient.get(`/api/subtopic/topic/${topicId}`);

    c(subtopics)
    subtopicsContainer.innerHTML = '';

    subtopics.forEach((item)=>{
        subtopicsContainer.appendChild(createSubtopicItem(item));
    })
    
}

function setModule(module){
    document.getElementById('selectedModule').innerText = module
}

function setTopics(topic){
    document.getElementById('selectedTopic').innerText = topic
}

const showProfileOption = ()=>{
    profileOptions.classList.toggle('show')
}
const hideProfileOption = ()=>{
    profileOptions.classList.remove('show')
}



footerProfileBtn.addEventListener('click', showProfileOption)

document.addEventListener('click', (e) => {
    // Check if click is outside both profileOptions and footerProfileBtn
    // if (!profileOptions.contains(e.target) && !footerProfileBtn.contains(e.target)) {
    //     hideProfileOption()
    // }
    
    if (!selectCourse.contains(e.target) && !selectCourseBtn.contains(e.target)) {
        hideSelectCourse()
    }
})

function createTopicItem(moduleId, topicId, topicName) {

    const mtItem = document.createElement('div');
    mtItem.classList.add('mt-item');
    mtItem.setAttribute('data-item', topicId);
    mtItem.setAttribute('parent', moduleId);
    mtItem.setAttribute('topics-name', topicName);

    const mtItemWrapper = document.createElement('div');
    mtItemWrapper.classList.add('mt-item-wrappar');
    mtItem.appendChild(mtItemWrapper);

    // Topic Item Text
    const mtItemText = document.createElement('div');
    mtItemText.classList.add('mt-item-text');
    mtItemText.textContent = topicName;
    mtItemWrapper.appendChild(mtItemText);

    return mtItem;
}

function createSubtopicItem(subtopicItem) {
    
    const stItem = document.createElement('div');
    stItem.classList.add('st-item');
    // stItem.setAttribute('data-subtopic', subtopicId);
    // stItem.setAttribute('parent-topic', parentTopicId);

    // --- Header ---
    const header = document.createElement('div');
    header.classList.add('sti', 'sti-header');
    header.textContent = subtopicItem.name;
    stItem.appendChild(header);

    // --- Body ---
    const bodyDiv = document.createElement('div');
    bodyDiv.classList.add('sti', 'sti-body');
    bodyDiv.textContent = subtopicItem.description;
    stItem.appendChild(bodyDiv);

    // --- Tasks Container ---
    // const tasks = document.createElement('div');
    // tasks.classList.add('sti', 'sti-tasks');

    // const tasksHeaderDiv = document.createElement('div');
    // tasksHeaderDiv.classList.add('sti-tasks-header');
    // tasksHeaderDiv.textContent = tasksHeader;
    // tasks.appendChild(tasksHeaderDiv);

    // const tasksBodyDiv = document.createElement('div');
    // tasksBodyDiv.classList.add('sti-tasks-body');
    // tasksBodyDiv.textContent = tasksBody;
    // tasks.appendChild(tasksBodyDiv);

    // stItem.appendChild(tasks);

    // // --- Remarks Container ---
    // const remarks = document.createElement('div');
    // remarks.classList.add('sti', 'sti-remarks');

    // const remarksHeaderDiv = document.createElement('div');
    // remarksHeaderDiv.classList.add('sti-remarks-header');
    // remarksHeaderDiv.textContent = remarksHeader;
    // remarks.appendChild(remarksHeaderDiv);

    // const remarksBodyDiv = document.createElement('div');
    // remarksBodyDiv.classList.add('sti-remarks-body');
    // remarksBodyDiv.textContent = remarksBody;
    // remarks.appendChild(remarksBodyDiv);

    // stItem.appendChild(remarks);

    return stItem;
}


function createModuleItem(module) {
            // --- Module Item (Root) ---
            const moduleItem = document.createElement('div');
            moduleItem.classList.add('module-item');

            // --- Module Item Wrapper ---
            const moduleItemWrapper = document.createElement('div');
            moduleItemWrapper.classList.add('module-item-wrappar');
            moduleItemWrapper.id = module.moduleId;

            moduleItem.appendChild(moduleItemWrapper);

            // --- Module Text (Title) ---
            const moduleText = document.createElement('div');
            moduleText.classList.add('module-text');
            moduleText.textContent = module.name;
            moduleItemWrapper.appendChild(moduleText);

            // --- Dropdown Icon Container ---
            const iconContainer = document.createElement('div');
            iconContainer.classList.add('module-item-dicon');
            moduleItemWrapper.appendChild(iconContainer);

            

            // --- SVG Icon (Reusing the SVG string for simplicity in construction) ---
            const iconSvg = `
                <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5.70711 9.71069C5.31658 10.1012 5.31658 10.7344 5.70711 11.1249L10.5993 16.0123C11.3805 16.7927 12.6463 16.7924 13.4271 16.0117L18.3174 11.1213C18.708 10.7308 18.708 10.0976 18.3174 9.70708C17.9269 9.31655 17.2937 9.31655 16.9032 9.70708L12.7176 13.8927C12.3271 14.2833 11.6939 14.2832 11.3034 13.8927L7.12132 9.71069C6.7308 9.32016 6.09763 9.32016 5.70711 9.71069Z" fill="currentColor"/>
                </svg>
            `;
            iconContainer.innerHTML = iconSvg; // Injecting SVG content


            const moduleTopics = document.createElement('div');
            moduleTopics.classList.add('module-topics');
            moduleTopics.id="mod-" + module.moduleId
            moduleTopics.setAttribute("module-name", module.name)

            moduleItem.appendChild(moduleTopics);

            return moduleItem;
        }

function createCourseSelector(courseOptions) { 
    selectCourse.innerHTML = ""

    courseOptions.forEach(option => {
        const item = document.createElement('div');

        item.className = 'selectCourseItems';
        item.setAttribute('data-course-selected', option.courseId);

        item.textContent = `${option.code} - ${option.name}`;

        item.dataset.courseCode = option.code;
        item.dataset.courseName = option.name;


        item.addEventListener('click', function () {
            selectCourse.querySelectorAll('.selectCourseItems').forEach(el => {
                el.classList.remove('active');
            });
            this.classList.add('active');
            selectCourse.dataset.selected = option.courseId;
            console.log('Selected:', option.courseId);
        });

        selectCourse.appendChild(item);
    });
    
    if (courseOptions.length > 0) {
        selectCourse.querySelector('.selectCourseItems')?.classList.add('active');
        selectCourse.dataset.selected = courseOptions[0].value;

        selectedCourse = courseOptions[0];
        selectCourseText.innerText = selectedCourse.code + ' - ' + selectedCourse.name.substring(0, 50);

        console.log(selectedCourse)

    }

}

function hideActualContentId(){
    actualContentId.classList.add('hide')
}
function showActualContentId(){
    actualContentId.classList.remove('hide')
}

function hideSubtopicsContainer(){
    subtopicsContainer.classList.add('hide')
}
function showSubtopicsContainer(){
    subtopicsContainer.classList.remove('hide')
}

function updateView() {
    if (isSubtopicsContainerOpen) {
        // Show subtopics → hide actual content
        showSubtopicsContainer();
        hideActualContentId();
    } else {
        // Show actual content → hide subtopics
        showActualContentId();
        hideSubtopicsContainer();
    }
}

function openSubtopics() {
     if (isSubtopicsContainerOpen) {
        return;
    }
    isSubtopicsContainerOpen = true;
    updateView();
}

function openActualContent() {
     if (!isSubtopicsContainerOpen) {
        return;
    }
    isSubtopicsContainerOpen = false;
    updateView();
}


cmItems.forEach(item=>{
    
    item.addEventListener('click', ()=>{

        const clickedItem = item.getAttribute('item-data')
        setModule(selectedCourse.name)

        if(clickedItem === 'qs') {
            setTopics('Overview')
        } else if (clickedItem==='tasks'){
            setTopics('Tasks')
            
        } else if (clickedItem==='progress'){
            setTopics('Progress')
            
        }

        openActualContent();

    })
})



document.addEventListener("DOMContentLoaded", async () => {

    openSubtopics();
    console.log(subtopicsContainer)
    const userToken = getDecryptedToken('eat');
    if (!userToken) { 
        console.log(userToken)
    } else {


        // `/api/course/list?page=${pageNumber}&size=${pageSize}&sort=${sortField}`
        const userData = await apiClient.get(`/oauth/userinfo`);
        const courses = await apiClient.get(`/api/course/list?page=${pageNumber}&size=${pageSize}&sort=${sortField}`);
        // const userData = await apiClient.get(`/oauth/userinfo`);

        // createCourseSelector(courses);
        // loadModules(selectedCourse.courseId)

        

    }
});