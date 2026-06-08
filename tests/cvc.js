// CSV 1 Object

const csv1 = [
  {
    test_id: "TC001",
    input: "valid_user@email.com",
    expected_output: "login_success",
    browser: "chrome"
  },
  {
    test_id: "TC002",
    input: "invalid_user",
    expected_output: "login_error_msg",
    browser: "chrome"
  },
  {
    test_id: "TC003",
    input: "empty_string",
    expected_output: "field_required_msg",
    browser: "chrome"
  },
  {
    test_id: "TC005",
    input: "special!@#chars",
    expected_output: "validation_error",
    browser: "chrome"
  },
  {
    test_id: "TC007",
    input: "admin@corp.com",
    expected_output: "admin_dashboard",
    browser: "chrome"
  },
  {
    test_id: "TC010",
    input: "locked_account@email.com",
    expected_output: "account_locked_msg",
    browser: "chrome"
  }
];
// CSV 2 Object

const csv2 = [
  {
    test_id: "TC002",
    input: "invalid_user",
    expected_output: "login_error_msg",
    browser: "firefox"
  },
  {
    test_id: "TC004",
    input: "sql_injection_payload",
    expected_output: "login_error_msg",
    browser: "firefox"
  },
  {
    test_id: "TC005",
    input: "special!@#chars",
    expected_output: "validation_error",
    browser: "firefox"
  },
  {
    test_id: "TC006",
    input: "very_long_string_256chars",
    expected_output: "field_maxlength_error",
    browser: "firefox"
  },
  {
    test_id: "TC008",
    input: "unicode_ñoño@test.com",
    expected_output: "login_success",
    browser: "firefox"
  },
  {
    test_id: "TC010",
    input: "locked_account@email.com",
    expected_output: "account_locked_msg",
    browser: "firefox"
  }
];

// CSV 3 Object




const csv3 = [
  {
    test_id: "TC001",
    input: "valid_user@email.com",
    expected_output: "login_success",
    browser: "edge"
  },
  {
    test_id: "TC003",
    input: "empty_string",
    expected_output: "field_required_msg",
    browser: "edge"
  },
  {
    test_id: "TC006",
    input: "very_long_string_256chars",
    expected_output: "field_maxlength_error",
    browser: "edge"
  },
  {
    test_id: "TC009",
    input: "expired_session_token",
    expected_output: "redirect_to_login",
    browser: "edge"
  },
  {
    test_id: "TC010",
    input: "locked_account@email.com",
    expected_output: "account_locked_msg",
    browser: "edge"
  },
  {
    test_id: "TC011",
    input: "new_user_signup@test.com",
    expected_output: "welcome_page",
    browser: "edge"
  }
];

const mergeCSV = [...csv1, ...csv2 , ...csv3] 



console.log(mergeCSV)


const uniqueMap = new Map();

mergeCSV.forEach( record => {


   if(!uniqueMap.has(record.test_id)){
    uniqueMap.set(
      record.test_id,
      record
    );
    


   }
});

const result = Array.from(uniqueMap.values());
console.log(result)