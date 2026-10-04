// These functions are used by files in the /admin folder

// widgetEdit
function widgetTypeChanged(fncValue){
    switch (fncValue){
        case 'List':
            $('#chartTypeDIV').addClass('hide');
            $('#colorDIV').addClass('hide');
            $('#skipFooterDIV').removeClass('hide');
            $('#skipSQLDIV').removeClass('hide');
            break;
        case 'Link':
            $('#skipFooterDIV').addClass('hide');
            $('#colorDIV').addClass('hide');
            $('#chartTypeDIV').addClass('hide');
            $('#skipSQLDIV').addClass('hide');
            break;
        case 'Chart':
            $('#skipFooterDIV').addClass('hide');
            $('#colorDIV').addClass('hide');
            $('#chartTypeDIV').removeClass('hide');
            $('#skipSQLDIV').removeClass('hide');
            break;
        default: // Count
            $('#chartTypeDIV').addClass('hide');
            $('#skipFooterDIV').addClass('hide');
            $('#colorDIV').removeClass('hide');
            $('#skipSQLDIV').removeClass('hide');
            break;
    } // switch
} // widgetTypeChanged
// widgetEdit
function showHideLinkOptions(){
    let fncLink = $('#wtkwtkWidgetWidgetURL').val();
    if (fncLink != ''){
        $('#PassRNGDIV').removeClass('hide');
        $('#WindowModalDIV').removeClass('hide');
    } else {
        $('#PassRNGDIV').addClass('hide');
        $('#WindowModalDIV').addClass('hide');
    }
}

function moneyStatsRptFilter(){
    let fncFormData = $('#dateRngForm').serialize();
    fncFormData = fncFormData + '&apiKey=' + pgApiKey;
    $('#payChartSPAN').text('');
    $('#provChartSPAN').text('');

    $.ajax({
        type: "POST",
        url: '/admin/moneyStats.php?TableID=wtkRpt2',
        data: (fncFormData),
        success: function(data) {
            $('#payChartSPAN').html(data);
        }
    })
    $.ajax({
        type: "POST",
        url: '/admin/moneyStats.php?TableID=wtkRpt3',
        data: (fncFormData),
        success: function(data) {
            $('#provChartSPAN').html(data);
        }
    })
    $('#payFilterMsg').html('&nbsp;');
}

function moneyHistoryRptFilter(){
    waitLoad('on');
    let fncDone = 0;
    let fncToDo = 4;
    $('#qtrChartSPAN').text('');
    $('#revenueChartSPAN').text('');
    $.ajax({
        type: "POST",
        url: '/admin/moneyHistory.php',
        data: { apiKey: pgApiKey, TableID: 'wtkRpt2'},
        success: function(data) {
            fncDone ++;
            $('#revenueChartSPAN').html(data);
            let fncRefundsLastYear = parseFloat($('#wtkTotalRefundsLastYear').text().replace(',', ''));
            let fncRefundsCurrentYear = parseFloat($('#wtkTotalRefundsCurrentYear').text().replace(',', ''));
            let fncResult = (fncRefundsLastYear - fncRefundsCurrentYear);
            let fncFormattedResult = fncResult.toLocaleString('en-US', {maximumFractionDigits: 2});
            if (fncRefundsCurrentYear < fncRefundsLastYear){
                $('#refundGoodDifAmt').text(fncFormattedResult);
                $('#refundGoodNews').removeClass('hide');
            } else {
                let fncBadResult = (fncRefundsCurrentYear - fncRefundsLastYear);
                if (fncBadResult != 0) {
                    let fncBadFormattedResult = fncBadResult.toLocaleString('en-US', {maximumFractionDigits: 2});
                    $('#refundBadDifAmt').text(fncBadFormattedResult);
                    $('#refundBadNews').removeClass('hide');
                }
            }
            let fncIncomeLastYear = parseFloat($('#wtkTotalIncomeLastYear').text().replace(/,/g, ''));
            let fncIncomeCurrentYear = parseFloat($('#wtkTotalIncomeCurrentYear').text().replace(/,/g, ''));
            let fncIncResult = (fncIncomeCurrentYear - fncIncomeLastYear);
            let fncIncFormattedResult = fncIncResult.toLocaleString('en-US', {maximumFractionDigits: 2});
            if (fncIncomeCurrentYear > fncIncomeLastYear){
                $('#incomeGoodDifAmt').text(fncIncFormattedResult);
                $('#incomeGoodNews').removeClass('hide');
            } else {
                fncIncResult = (fncIncomeLastYear - fncIncomeCurrentYear);
                if (fncIncResult != 0) {
                    fncIncFormattedResult = fncIncResult.toLocaleString('en-US', {maximumFractionDigits: 2});
                    $('#incomeBadDifAmt').text(fncIncFormattedResult);
                    $('#incomeBadNews').removeClass('hide');
                }
            }

            if (fncToDo == fncDone){
                $('#rptsRow').removeClass('hide');
                let fncTabs = document.querySelectorAll('.tabs');
                let fncTmp = M.Tabs.init(fncTabs); // it is critical this is only done after all have loaded
                waitLoad('off');
            }
        }
    })
    $.ajax({
        type: "POST",
        url: '/admin/moneyHistory.php',
        data: { apiKey: pgApiKey, TableID: 'wtkRpt1'},
        success: function(data) {
            fncDone ++;
            $('#qtrChartSPAN').html(data);
            if (fncToDo == fncDone){
                $('#rptsRow').removeClass('hide');
                let fncTabs = document.querySelectorAll('.tabs');
                let fncTmp = M.Tabs.init(fncTabs); // it is critical this is only done after all have loaded
                waitLoad('off');
            }
        }
    })
    $.ajax({
        type: "POST",
        url: '/admin/moneyHistory.php',
        data: { apiKey: pgApiKey, TableID: 'wtkRpt3'},
        success: function(data) {
            fncDone ++;
            $('#netChartSPAN').html(data);
            if (fncToDo == fncDone){
                $('#rptsRow').removeClass('hide');
                let fncTabs = document.querySelectorAll('.tabs');
                let fncTmp = M.Tabs.init(fncTabs); // it is critical this is only done after all have loaded
                waitLoad('off');
            }
        }
    })
    $.ajax({
        type: "POST",
        url: '/admin/moneyHistory.php',
        data: { apiKey: pgApiKey, TableID: 'wtkRpt4'},
        success: function(data) {
            fncDone ++;
            $('#netQtrChartSPAN').html(data);
            if (fncToDo == fncDone){
                $('#rptsRow').removeClass('hide');
                let fncTabs = document.querySelectorAll('.tabs');
                let fncTmp = M.Tabs.init(fncTabs); // it is critical this is only done after all have loaded
                waitLoad('off');
            }
        }
    })
}

// promoPlanEdit
function showCodeMaker(){
    $('#codeMaker').removeClass('hide');
    $('#showBtn').addClass('hide');
}
// promoPlanEdit
function generatePromoCodes(){
    var fncId = $('#ID1').val();
    var fncQty = $('#qty').val();
    var fncCodeLength = $('#codeLength').val();
    $.ajax({
        type: "POST",
        url:  'ajxGenPromoCodes.php',
        data: { apiKey: pgApiKey, id: fncId, qty: fncQty, codeLength: fncCodeLength },
            success: function(data) {
                $('#codeMaker').addClass('hide');
                $('#showBtn').removeClass('hide');
                let fncMsgDiv = document.getElementById('theCodes');
                fncMsgDiv.innerHTML = data;
            }
    })

}

// wtkBuilder
function ajaxWTKbuild(fncVersion = '') {
    let fncBrFile = $('#wtkRFBBrPHPfilename').val();
    let fncUpFile = $('#wtkRFBUpPHPfilename').val();
//    if ((fncBrFile == undefined) && (fncUpFile == undefined)){
    if ((fncBrFile == '') && (fncUpFile == '')){
        wtkAlert('Enter the name of the List and/or Form PHP page you wish to create.');
    } else {
        let fncFormData = $('#wtkBuild').serialize();
        fncFormData = fncFormData + '&apiKey=' + pgApiKey ;
        waitLoad('on');
        let fncWTKfile = 'wtkBuilder' + fncVersion + '.php';
        $.ajax({
            type: 'POST',
            url:  fncWTKfile,
            data: (fncFormData),
            success: function(data) {
                M.toast({html: 'Your file has been created!', classes: 'rounded'});
                $('#buildMsg').html(data);
                waitLoad('off');
                wtkFixSideNav();
            }
        })
    }
} // ajaxWTKbuild

// reportEdit
function hideRptFields(fncValue){
    if (fncValue == ''){
        $('#RptSelectDIV').removeClass('hide');
        $('#filterOpsDIV').removeClass('hide');
        $('#browseAffectsDIV').removeClass('hide');
        $('#chartOpsDIV').removeClass('hide');
        $('#dateFilterDIV').removeClass('hide');
    } else {
        $('#RptSelectDIV').addClass('hide');
        $('#filterOpsDIV').addClass('hide');
        $('#browseAffectsDIV').addClass('hide');
        $('#chartOpsDIV').addClass('hide');
        $('#dateFilterDIV').addClass('hide');
    }
}
function showHideChartTypes(fncValue){
    if ($('#wtkwtkReportsGraphRpt').is(':checked')) {
        $('#chartSupressDIV').removeClass('hide');
        $('#chartTypeDIV').removeClass('hide');
    } else {
        $('#chartSupressDIV').addClass('hide');
        $('#chartTypeDIV').addClass('hide');
    }
}

// sendEmail
function showEmailOrUser(){
    if ($('#UserOrEmail').is(':checked')) {
        $('#UserUIDDIV').addClass('hide');
        $('#ToEmailDIV').removeClass('hide');
    } else {
        $('#UserUIDDIV').removeClass('hide');
        $('#ToEmailDIV').addClass('hide');
    }
}
// sendEmail
function adminValidateEmail(fncPage = 'sendEmail'){
    wtkDisableBtn('sendEmailBtn');
    if (elementExist('HasModalTinyMCE')){
        if (elementExist('EmailMsg')){
            var fncHasTinyMCE = $('#HasModalTinyMCE').val();
            let fncTextArea = fncHasTinyMCE.replace('textarea#','');
            let fncNewValue = tinymce.get(fncTextArea).getContent();
            $('#EmailMsg').val(fncNewValue);
        }
    }
    if (wtkRequiredFieldsFilled('FemailResults')) {
        var fncSendEmail = 'N';
        if ($('#UserOrEmail').is(':checked')) {
            let fncToEmail = $('#ToEmail').val();
            if (fncToEmail == ''){
                wtkAlert('Enter an email address to send to');
            } else {
                if (isValidEmail(fncToEmail)) {
                    fncSendEmail = 'Y';
                } else {
                    wtkAlert('Email address is not valid');
                }
            }
        } else {
            fncSendEmail = 'Y';
        }
        if (fncSendEmail == 'Y'){
            modalSave('/admin/' + fncPage,'emailResults');
            let fncId = document.getElementById('modalWTK');
            let fncModal = M.Modal.getInstance(fncId);
            fncModal.close();
            M.toast({html: 'The email has been sent.', classes: 'green rounded'});
        }
    } // wtkRequiredFieldsFilled
}
// pickEmailTemplate
function adminEmailing(fncEmailGroup, fncId, fncMode = 'SendOne'){
    waitLoad('on');
    if (fncMode == 'SendOne') {
        $('#adminSendBtn').addClass('hide');
    } else {
        wtkDisableBtn('adminSendBtn');
    }
    let fncEmailCode = $('#EmailCode').val();
    let fncEmailHTM = $('#EmailHTM').val();
    $.ajax({
        type: 'POST',
        url: '/admin/email' + fncEmailGroup + '.php',
        data: { apiKey: pgApiKey, id: fncId, emailCode: fncEmailCode,
                Mode: fncMode, EmailHTM: fncEmailHTM },
        success: function(data) {
            $('#techNote').addClass('hide');
            $('#emailResults').html(data);
            waitLoad('off');
            M.toast({html: 'Email sent', classes: 'rounded green'});
        }
    })
}

// affiliateEdit
function resetAffiliate(fncID){
    $.ajax({
        type: 'POST',
        url: 'ajxResetAffiliate.php',
        data: { apiKey: pgApiKey, id: fncID },
        success: function(data) {
            M.toast({html: 'Affiliate has been reset', classes: 'green rounded'});
        }
    })
}
function ajxDeleteNotify(fncTbl, fncId, fncDelDate, fncDesign = 'SPA', fncConfirm = 'N') {
    // use when browse does not have totals and therefore does not need refresh
    if (fncDesign == '') {
        fncDesign = pgMPAvsSPA;
    }
    let fncOK = false;
    if ((fncConfirm == 'Y') || (fncConfirm == true)) {
        fncOK = confirm('Are you certain you want to delete?');
    } else {
        fncOK = true;
    }
    if (fncOK == true) {
        $('#D' + fncTbl + fncId).addClass('hide');
        let fncTableRow = document.getElementById('D' + fncTbl + fncId);
        fncTableRow.style.display = 'none';
        $.ajax({
            type: 'POST',
            url:  '/admin/ajxDeleteNotify.php',
            data: { apiKey: pgApiKey, tbl: fncTbl, id: fncId, date: fncDelDate, wtkDesign: fncDesign},
            success: function(data) { }
        })
    }
} // ajxDeleteNotify
// BEGIN user select via modal window
function wtkUserAutoFill(fncType, fncName) {
    if (fncName.length > 2) {
        $.ajax({
            type: 'POST',
            url: '/admin/ajxUserLookup.php',
            data: { apiKey: pgApiKey, type: fncType, name: fncName },
            success: function(data) {
                $('#foundUsers').html(data);
            }
        })
    }
}
function openUserLookup(fncLookupType, fncUserNameRefresh, fncSetUserColumn){
    $('#UserLookup').val('');
    $('#UserLookupType').val(fncLookupType);
    $('#UserSetColumn').val(fncSetUserColumn);
    $('#UserNameRefresh').val(fncUserNameRefresh);
    $('#foundUsers').html('');
    let fncId = document.getElementById('modalUsers');
    let fncModal = M.Modal.getInstance(fncId);
    fncModal.open();
    $('#UserLookup').select();
}
function chooseUser(fncUserUID, fncUserName) {
    $('#' + $('#UserSetColumn').val()).val(fncUserUID);
    $('#' + $('#UserNameRefresh').val()).val(fncUserName);
    closeUserLookup();
}

function closeUserLookup(){
    let fncId = document.getElementById('modalUsers');
    let fncModal = M.Modal.getInstance(fncId);
    fncModal.close();
}
//  END  user select via modal window
