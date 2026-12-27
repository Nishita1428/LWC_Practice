import { LightningElement, track } from 'lwc';

export default class ButtonIconStatefulBasic extends LightningElement {
    @track likeState = false;
    @track answerState = false;
    @track likeStateSize01 = false;
    @track likeStateSize02 = false;
    @track likeStateSize03 = false;
    @track likeStateSize04 = false;
    @track likeStateDisabled = false;
    @track answerStateDisabled = false;


    displayNone = true;
    displayone = false;
    displaytwo = false;
    displaythree = false;

    handleClick1() {
        this.displayone = true;
        this.displaytwo = false;
        this.displaythree = false;
    }
    handleClick2() {
        this.displaytwo = true;
        this.displayone = false;
        this.displaythree = false;
    }
    handleClick3() {
        this.displaythree = true;
        this.displayone = false;
        this.displaytwo = false;
    }

    handleLikeButtonClick() {
        this.likeState = !this.likeState;
    }

    handleAnswerButtonClick() {
        this.answerState = !this.answerState;
    }

    handleLikeButtonSizeClick(event) {
        const buttonNumber = event.target.dataset.buttonNumber;

        this[`likeStateSize${buttonNumber}`] = !this[`likeStateSize${buttonNumber}`];
    }

    handleLikeButtonDisabledClick() {
        this.likeStateDisabled = !this.likeStateDisabled;
    }

    handleAnswerButtonDisabledClick() {
        this.answerStateDisabled = !this.answerStateDisabled;
    }
}